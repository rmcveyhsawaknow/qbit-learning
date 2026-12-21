// Run locally as the owner after the CODEOWNERS change has reached main.
// GitHub's ordinary Actions token cannot change repository administration.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const repo = 'rmcveyhsawaknow/qbit-learning'
const read = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const { description, homepage } = JSON.parse(read('package.json'))
const ruleset = JSON.parse(read('.github/main-review.json'))
function api(path = '', method = 'GET', data) {
  const command = ['api', '--hostname', 'github.com', '--method', method, 'repos/' + repo + path]
  if (data) command.push('--input', '-')
  const json = execFileSync('gh', command, {
    encoding: 'utf8',
    input: JSON.stringify(data),
    stdio: ['pipe', 'pipe', 'inherit'],
  })
  return JSON.parse(json)
}

const current = api()
assert.equal(current.full_name, repo)
assert(current.permissions.admin, 'Sign into GitHub CLI with repository administration access.')
if (current.description !== description || current.homepage !== homepage) {
  const updated = api('', 'PATCH', { description, homepage })
  assert.equal(updated.description, description)
  assert.equal(updated.homepage, homepage)
}
console.log('Verified repository description and homepage.')
if (process.argv[2] === '--about-only') process.exit(0)

const owners = api('/contents/.github/CODEOWNERS?ref=main')
const content = Buffer.from(owners.content, 'base64').toString('utf8')
assert.equal(
  content,
  read('.github/CODEOWNERS'),
  'Merge and pull the reviewed CODEOWNERS change before configuring protection.',
)
assert.deepEqual(
  content.split('\n').filter((line) => line.trim() && !line.startsWith('#')),
  ['* @rmcveyhsawaknow'],
)
assert.deepEqual(api('/codeowners/errors?ref=main').errors, [])
const existing = api('/rulesets?includes_parents=false&per_page=100').find(
  (rule) => rule.name === ruleset.name,
)
if (!existing) api('/rulesets', 'POST', ruleset)
// Never overwrite an existing ruleset or weaken another branch rule.
const active = api('/rules/branches/main')
const protection = active.find(
  (rule) =>
    rule.type === 'pull_request' &&
    rule.parameters.require_code_owner_review &&
    rule.parameters.required_approving_review_count >= 1 &&
    rule.parameters.dismiss_stale_reviews_on_push,
)
assert(protection, 'No active owner review rule. Inspect the existing rulesets on GitHub.')
const applied = api('/rulesets/' + protection.ruleset_id)
assert.equal(applied.enforcement, 'active')
assert.deepEqual(applied.bypass_actors, [], 'Check the existing bypass list in GitHub settings.')
console.log(
  'Verified owner review on main. GitHub prevents authors from approving their own pull requests.',
)
