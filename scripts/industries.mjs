import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { icons } from 'lucide'
import { cues, industries, lessons, sectors, topics } from '../src/tracks/catalog.ts'

// Use the same names, scenarios and opening narration as the lesson player.
const featured = new Set(['banking', 'electricity', 'health', 'manufacturing', 'pharma', 'telecom'])
const symbols = {
  air: 'Plane',
  agriculture: 'Tractor',
  auto: 'CarFront',
  banking: 'Landmark',
  chemicals: 'FlaskConical',
  chips: 'Cpu',
  construction: 'HardHat',
  defense: 'ShieldCheck',
  education: 'GraduationCap',
  electricity: 'BatteryCharging',
  environment: 'Leaf',
  food: 'Wheat',
  government: 'Building2',
  health: 'HeartPulse',
  hospitality: 'BedDouble',
  insurance: 'Umbrella',
  it: 'CloudCog',
  logistics: 'Truck',
  manufacturing: 'Factory',
  media: 'Clapperboard',
  mining: 'Pickaxe',
  nonprofit: 'HandHeart',
  oil: 'Fuel',
  pharma: 'Dna',
  property: 'House',
  research: 'Microscope',
  retail: 'ShoppingBag',
  services: 'BriefcaseBusiness',
  sports: 'Volleyball',
  telecom: 'RadioTower',
  water: 'Droplets',
  wholesale: 'Boxes',
}
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function badge(id) {
  const symbol = icons[symbols[id]]
  if (!symbol) throw new Error('Missing Lucide icon for industry ' + id)
  const paths = symbol.map(([tag, attrs]) => {
    const props = Object.entries(attrs).map(([key, value]) => `${key}="${value}"`)
    return `<${tag} ${props.join(' ')}/>`
  })
  const [ink, paper] = {
    schedule: ['#116359', '#d9f0e7'],
    risk: ['#234888', '#dfebfa'],
    material: ['#684279', '#f0e3f5'],
    alignment: ['#99550e', '#ffebc6'],
    sourceCheck: ['#99550e', '#ffebc6'],
    audit: ['#9e2a38', '#fbe3de'],
    printPlan: ['#9e2a38', '#fbe3de'],
  }[sectors[id].topic]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <circle cx="31" cy="33" r="29" fill="${paper}"/>
    <circle cx="31" cy="33" r="25" stroke="${ink}" stroke-opacity=".24" fill="none"/>
    <g transform="translate(16 18) scale(1.25)" fill="none" stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths.join('')}</g>
    <path d="M53 1Q54 10 62 11Q54 12 53 21Q52 12 44 11Q52 10 53 1" fill="#ce9136" stroke="#fffdf9" stroke-width="1.4"/>
  </svg>`
}

function card(id) {
  const { name, scenario, terms, topic } = sectors[id]
  const lines = cues(id)
  const seconds = Math.ceil(lines.at(-1).end)
  const keywords = [terms, lessons[topic].name, lessons[topic].tag].join(' ')
  return `<li data-terms="${escape(keywords)}"${featured.has(id) ? ' data-featured' : ''}>
    <a href="learn/#track=industry&amp;lesson=${id}" aria-labelledby="name-${id} scenario-${id}" aria-describedby="intro-${id}">
      <div class="industry-name">
        <img src="assets/industries/${id}.svg" alt="" width="64" height="64"${featured.has(id) ? '' : ' loading="lazy"'}>
        <h3 id="name-${id}">${escape(name)}</h3>
      </div>
      <p id="intro-${id}">${escape(lines[0].text)}</p>
      <div class="scenario">
        <span id="scenario-${id}">${escape(scenario)}</span>
        <svg aria-hidden="true"><use href="assets/icons.svg#ArrowRight"/></svg>
        <time datetime="PT${seconds}S">${seconds} sec</time>
      </div>
    </a>
  </li>`
}

export async function buildDirectory(site) {
  const template = await readFile('site/index.html', 'utf8')
  await mkdir(site + '/assets/industries', { recursive: true })
  await Promise.all(industries.map((id) => writeFile(`${site}/assets/industries/${id}.svg`, badge(id))))
  const html = template
    .replaceAll('{{industries}}', industries.length)
    .replaceAll('{{simulations}}', topics.length - 1)
    .replaceAll('{{introSeconds}}', Math.ceil(cues('basics').at(-1).end))
    .replace('<!-- industry cards -->', () => industries.map(card).join('\n'))
  await writeFile(site + '/index.html', html)
}
