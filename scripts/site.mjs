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
// A dated release snapshot can be read without contacting the counter provider.
if (process.env.PUBLIC_COUNT_SNAPSHOT === '1') {
  const path = site + '/index.html'
  let page = await readFile(path, 'utf8')
  const keys = ['welcome', 'lesson', 'download']
  try {
    const values = await Promise.all(keys.map((key) => counter(key, 'get')))
    const date = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'
    keys.forEach((key, i) => {
      page = page.replace(
        `data-count="${key}">—`,
        `data-count="${key}">${values[i].toLocaleString('en-US')}`,
      )
    })
    const marker = 'id="read-status" role="status">'
    page = page.replace(marker, marker + 'Release snapshot from ' + date + '.')
  } catch {
    console.warn('Public counts unavailable. Visitors can still request live totals.')
  }
  await writeFile(path, page)
}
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
await writeFile(film, html.replace('</head>', '<script type="module" src="../usage.js"></script></head>'))
console.log('Built ' + site + '/')
