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

it('proposes an owner review for every main change with no bypass or release branch restriction', () => {
  const config = JSON.parse(read('.github/main-review.json'))
  expect(config.enforcement).toBe('active')
  expect(config.bypass_actors).toEqual([])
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
