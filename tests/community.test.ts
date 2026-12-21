import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const read = (path: string) => readFileSync(path, 'utf8')

it('uses one project description and links the repository to the public app', () => {
  const { homepage, description, license } = JSON.parse(read('package.json'))
  expect(homepage).toBe('https://rmcveyhsawaknow.github.io/qbit-learning/')
  const readme = read('README.md')
  expect(readme).toContain(description)
  for (const page of ['', 'learn/', '#usage', '#feedback', '#industries']) {
    expect(readme).toContain('](' + homepage + page + ')')
  }
  expect(license).toBe('MIT')
  expect(read('LICENSE')).toMatch(/^MIT License/)
  expect(read('site/index.html')).toContain('/issues/new?template=feedback.yml')
  expect(read('.github/ISSUE_TEMPLATE/feedback.yml')).toContain('name: Site feedback or question')
})

it('limits the main review bypass to the repository owner merging via a pull request', () => {
  const config = JSON.parse(read('.github/main-review.json'))
  expect(config.enforcement).toBe('active')
  expect(config.target).toBe('branch')
  expect(config.bypass_actors).toEqual([
    { actor_type: 'User', actor_id: 103210543, bypass_mode: 'pull_request' },
  ])
  expect(config.rules.map((r: { type: string }) => r.type).sort()).toEqual([
    'deletion',
    'non_fast_forward',
    'pull_request',
  ])
  expect(config.conditions.ref_name).toEqual({ include: ['refs/heads/main'], exclude: [] })
  expect(config.rules).toContainEqual(
    expect.objectContaining({
      type: 'pull_request',
      parameters: expect.objectContaining({
        require_code_owner_review: true,
        required_approving_review_count: 1,
        dismiss_stale_reviews_on_push: true,
      }),
    }),
  )
  const owners = read('.github/CODEOWNERS')
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#'))
  expect(owners).toEqual(['* @rmcveyhsawaknow'])
})
