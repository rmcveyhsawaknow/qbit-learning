import { cp, copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { buildDirectory } from './industries.mjs'

// Keep the welcome page and the app in separate directories. A project site
// lives below /qbit-learning/, so all runtime assets must be relative.
const site = '.cache/pages/qbit-learning'
await rm(site, { recursive: true, force: true })
await mkdir(site, { recursive: true })
await cp('site', site, { recursive: true })
await buildDirectory(site)
await writeFile(site + '/.nojekyll', '')
await copyFile('offline/from-qubit-to-part.html', site + '/from-qubit-to-part.html')
await build({
  base: './',
  logLevel: 'warn',
  build: { outDir: site + '/learn', emptyOutDir: true },
})
console.log('Built ' + site + '/')
