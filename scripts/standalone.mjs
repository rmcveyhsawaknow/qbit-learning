// Optional offline edition. Vite's normal build still emits independently cacheable assets.
import { build } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
const { output } = await build({
  configFile: false,
  logLevel: 'warn',
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
const css = output.find((c) => c.fileName.endsWith('.css')).source
const chunks = output.filter((c) => c.type === 'chunk')
if (chunks.length !== 1) throw new Error('Expected a single bundled entry')
const mark = 'data:image/svg+xml;base64,' + (await readFile('public/mark.svg')).toString('base64')
const js = chunks[0].code.replaceAll('/mark.svg', mark).replace(/<\/script/gi, '<\\/script')
const notices =
  (await readFile('LICENSE', 'utf8')) + '\n' + (await readFile('public/THIRD-PARTY-NOTICES.txt', 'utf8'))
const index = (await readFile('index.html', 'utf8'))
  .replace('/mark.svg', mark)
  .replace('</html>', () => '</html>\n<!--\n' + notices.replaceAll('-->', '—>') + '\n-->')
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(
    '<script type="module" src="/src/main.ts"></script>',
    () => '<script type="module">' + js + '</script>',
  )
if (!index.includes(js)) throw new Error('Missing entry script in HTML')
await mkdir('offline', { recursive: true })
await writeFile('offline/from-qubit-to-part.html', index)
