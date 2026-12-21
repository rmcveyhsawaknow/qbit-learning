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
  const command = [
    'api',
    '--hostname',
    'github.com',
    '--method',
    method,
    'repos/' + repo + path,
    '-H',
    'X-GitHub-Api-Version: 2026-03-10',
  ]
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

// A personal bypass applies to the person merging the PR. A role would also
// exempt other people who hold that role now or in the future.
const { id, type, login } = current.owner
assert.equal(type, 'User')
assert.equal(login, 'rmcveyhsawaknow')
assert.deepEqual(ruleset.bypass_actors, [{ actor_type: 'User', actor_id: id, bypass_mode: 'pull_request' }])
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
// The only automatic migration is adding the owner to this exact ruleset.
// Refuse to grant a bypass over extra rules or a broader branch pattern.
function checkScope(remote) {
  assert.equal(remote.name, ruleset.name)
  assert.equal(remote.target, 'branch')
  assert.equal(remote.enforcement, 'active')
  assert.deepEqual(remote.conditions, ruleset.conditions)
  assert.deepEqual(remote.rules.map((r) => r.type).sort(), ruleset.rules.map((r) => r.type).sort())
  const review = remote.rules.find((r) => r.type === 'pull_request')
  const expected = ruleset.rules.find((r) => r.type === 'pull_request')
  for (const [key, value] of Object.entries(expected.parameters)) {
    assert.equal(review.parameters[key], value, 'Unexpected review setting: ' + key)
  }
}

const existing = api('/rulesets?includes_parents=false&per_page=100').find(
  (rule) => rule.name === ruleset.name,
)
const ruleId = existing?.id ?? api('/rulesets', 'POST', ruleset).id
const path = '/rulesets/' + ruleId
let applied = api(path)
checkScope(applied)
if (existing && applied.bypass_actors?.length === 0) {
  api(path, 'PUT', { bypass_actors: ruleset.bypass_actors })
  applied = api(path)
  checkScope(applied)
}
assert.deepEqual(
  applied.bypass_actors,
  ruleset.bypass_actors,
  'Inspect the existing bypass list in GitHub settings.',
)
const active = api('/rules/branches/main')
assert(
  active.some(
    (rule) =>
      rule.ruleset_id === ruleId &&
      rule.type === 'pull_request' &&
      rule.parameters.require_code_owner_review &&
      rule.parameters.required_approving_review_count === 1 &&
      rule.parameters.dismiss_stale_reviews_on_push,
  ),
  'Owner review is not active on main. Inspect the ruleset in GitHub settings.',
)
console.log('Verified required owner review on main and a PR-only bypass for @' + login + '.')
