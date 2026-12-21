import { cp, copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { counter } from '../site/counters.js'
import { buildDirectory } from './industries.mjs'

// Keep the welcome page and the app in separate directories. A project site
// lives below /qbit-learning/, so all runtime assets must be relative.
const site = '.cache/pages/qbit-learning'
await rm(site, { recursive: true, force: true })
await mkdir(site, { recursive: true })
await cp('site', site, { recursive: true })
await buildDirectory(site)
const help = await readFile('src/view/quick-help.html', 'utf8')
let stats = await readFile('scripts/usage-panel.html', 'utf8')
// A dated release snapshot can be read without contacting the counter provider.
if (process.env.PUBLIC_COUNT_SNAPSHOT === '1') {
  const keys = ['welcome', 'lesson', 'download']
  try {
    const values = await Promise.all(keys.map((key) => counter(key, 'get')))
    const date = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'
    keys.forEach((key, i) => {
      stats = stats.replace(
        `data-count="${key}">—`,
        `data-count="${key}">${values[i].toLocaleString('en-US')}`,
      )
    })
    const marker = 'id="read-status" role="status">'
    stats = stats.replace(marker, marker + 'Release snapshot from ' + date + '.')
  } catch {
    console.warn('Public counts unavailable. Visitors can still request live totals.')
  }
}
const home = site + '/index.html'
const welcome = (await readFile(home, 'utf8'))
  .replace('<!-- quick help -->', () => help)
  .replace('<!-- public statistics -->', () => stats)
await writeFile(home, welcome)
await copyFile('LICENSE', site + '/LICENSE.txt')
await writeFile(site + '/.nojekyll', '')
await copyFile('offline/from-qubit-to-part.html', site + '/from-qubit-to-part.html')
await build({
  base: './',
  logLevel: 'warn',
  build: { outDir: site + '/learn', emptyOutDir: true },
})
// Only the hosted edition can participate. Keep the dev and offline builds independent.
const film = site + '/learn/index.html'
const html = await readFile(film, 'utf8')
await writeFile(
  film,
  html
    .replace('</head>', '<script type="module" src="../usage.js?v=2"></script></head>')
    .replace('</body>', () => '<div id="hosted-stats" hidden>' + stats + '</div></body>'),
)
console.log('Built ' + site + '/')
