import speech from './script.json' with { type: 'json' }
import recordings from './times.json' with { type: 'json' }

export const pages = ['foundation', 'use-case', 'industry'] as const
export type Page = (typeof pages)[number]
export const pageTitles = {
  foundation: 'Foundation',
  'use-case': 'Explore a use case',
  industry: 'Where will quantum fit in my industry?',
}
export const lessons = {
  basics: {
    name: 'Meet a qubit',
    tag: 'Interference',
    at: 300,
    source: 'phase',
    unit: '°',
    field: 'Relative phase',
    values: [0, 180, 5],
    question: 'Can two equal counts hide a difference?',
    task: 'Try 0° and 180°. Which setting makes output one certain after the last gate?',
    answer: '180°',
    other: '0°',
    why: 'At 180° the contributions to zero cancel. Before the mixing gate, the two outcomes were equally likely.',
    limit:
      'These arrows show the directions of two equal amplitudes. Each measurement gives one result. Repeat the preparation to estimate the odds.',
  },
  schedule: {
    name: 'Schedule two jobs',
    tag: 'Optimization',
    at: 320,
    source: 'slots',
    unit: '°',
    field: 'Cost phase',
    values: [0, 180, 5],
    question: 'Can two jobs share one resource without a clash?',
    task: 'Try a 90° phase. Which two plans avoid a conflict?',
    answer: '01 and 10',
    other: '00 and 11',
    why: 'Different bits mean different slots. At 90° the mixer cancels both conflicting plans in this ideal circuit.',
    limit:
      'This two-job example uses one round of the quantum approximate optimization algorithm (QAOA). A simple classical check covers all four plans. There is no demonstrated speed advantage.',
  },
  risk: {
    name: 'Estimate expected loss',
    tag: 'Probability',
    at: 440,
    source: 'loss',
    unit: '%',
    field: 'Event probability',
    values: [0, 100, 1],
    question: 'What does a rare event cost on average?',
    task: 'Change the probability. What determines the exact expected cost?',
    answer: 'Probability × cost',
    other: 'The number of shots',
    why: 'The trial count affects sampling noise. The expected loss comes directly from the input probability and the event cost.',
    limit:
      'The costs and probabilities are illustrative inputs. This circuit illustrates sampling, a prerequisite for studying amplitude estimation. It does not predict the chance of an event or accelerate this calculation.',
  },
  material: {
    name: 'Find the lowest energy',
    tag: 'Materials',
    at: 710,
    source: 'energy',
    unit: '°',
    field: 'Trial angle',
    values: [0, 360, 5],
    question: 'How does sharing an electron change its energy?',
    task: 'Try 135° and 225°. They have the same site probabilities. Is their energy the same?',
    answer: 'No, the signs matter',
    other: 'Yes, the odds match',
    why: 'The mixing measurement changes sign. In this model the energy is the imbalance minus the mixing term.',
    limit:
      'One electron, two ideal sites and arbitrary energy units. The exact minimum is −√2. A real material needs a richer model and validation against classical methods.',
  },
  alignment: {
    name: 'Calibrate a light sensor',
    tag: 'Sensing',
    at: 345,
    source: 'alignment',
    unit: '°',
    field: 'Phase error',
    values: [0, 180, 1],
    question: 'How can light reveal a tiny delay?',
    task: 'Compare 5° and 30°. Which setting gives fewer stray clicks on average?',
    answer: '5°',
    other: '30°',
    why: 'Smaller phase errors cancel more completely at the dark port in this range. Real counts vary from batch to batch.',
    limit:
      'The 1% target is a teaching threshold. An ordinary optical interferometer can show the same pattern. Test sensitivity and losses against it.',
  },
  sourceCheck: {
    name: 'Compare two photon sources',
    tag: 'Entanglement',
    at: 490,
    source: 'sourceCheck',
    unit: '',
    field: 'Readout',
    values: [0, 1, 1],
    question: 'Are matching bits enough to identify a photon pair?',
    task: 'Compare direct and mixed readouts. Which one separates these two sources?',
    answer: 'Mix both sides first',
    other: 'Read directly',
    why: 'The Bell pair always agrees in both tests. The matched random bits disagree half the time after a mixing gate on each side.',
    limit:
      'Two ideal source models, measured with fresh pairs. Full experimental verification needs additional settings, uncertainty estimates and separate detection channels.',
  },
  audit: {
    name: 'Check a sensor arm',
    tag: 'Linear equations',
    at: 730,
    source: 'audit',
    unit: ' mm',
    field: 'Load from clamp',
    values: [25, 100, 25],
    question: 'Can a simulated qubit help recover tip drop?',
    task: 'Slide the load toward the clamp. Which position produces less drop?',
    answer: '50 mm',
    other: '100 mm',
    why: 'With the load closer to the support, the bending moment falls. The classical tip estimate falls from 2.000 to 0.625 mm.',
    limit:
      'A 2.50 N load on a 100 × 20 × 5 mm ideal beam. The fitted circuit recovers a direction. Classical steps restore scale. Only the final readout is sampled.',
  },
  printPlan: {
    name: 'Choose a print allowance',
    tag: 'Design for printing',
    at: 888,
    source: 'reference',
    unit: ' layers',
    field: 'Layer count',
    values: [20, 35, 1],
    question: 'How many printed layers meet a 1.20 mm limit?',
    task: 'Try 30 and 31 layers with a 0.10 mm shortfall. Which clears the limit in both cases?',
    answer: '31 layers',
    other: '30 layers',
    why: 'At 30 layers the thin case drops 1.217 mm. At 31 layers it drops 1.101 mm. The clearance check compares unrounded values.',
    limit:
      'Classical ranking with 0.20 mm layers and a 2.50 N tip load. A qubit enters the optional beam solve, not the ranking. A single shortfall is not a reliability bound.',
  },
} satisfies Record<
  string,
  {
    name: string
    tag: string
    at: number
    source: string
    unit: string
    field: string
    values: number[]
    question: string
    task: string
    answer: string
    other: string
    why: string
    limit: string
  }
>
export type Topic = keyof typeof lessons
export const topics = Object.keys(lessons) as Topic[]
export type Sector = Exclude<keyof typeof speech, Topic>
type Industry = {
  name: string
  topic: Topic
  scenario: string
  terms: string
  cost?: number
  chance?: number
}
export const sectors: Record<Sector, Industry> = {
  agriculture: {
    name: 'Agriculture & forestry',
    topic: 'schedule',
    scenario: 'Irrigation pump',
    terms: 'farm fields fishing crops timber',
  },
  air: {
    name: 'Aerospace & aviation',
    topic: 'schedule',
    scenario: 'Inspection bay',
    terms: 'airline aircraft airport maintenance',
  },
  auto: {
    name: 'Automotive',
    topic: 'audit',
    scenario: 'Vehicle sensor mount',
    terms: 'car mobility vehicles transport',
  },
  banking: {
    name: 'Banking & finance',
    topic: 'risk',
    scenario: 'Loan default',
    terms: 'fintech loan lending credit investment financial capital markets',
    cost: 12000,
    chance: 4,
  },
  chemicals: {
    name: 'Chemicals & materials',
    topic: 'material',
    scenario: 'Bonding sites',
    terms: 'chemistry polymer molecule',
  },
  construction: {
    name: 'Construction & infrastructure',
    topic: 'schedule',
    scenario: 'Shared crane',
    terms: 'civil engineering crews buildings',
  },
  defense: {
    name: 'Defense & security',
    topic: 'schedule',
    scenario: 'Team test bench',
    terms: 'defence maintenance military',
  },
  education: {
    name: 'Education & training',
    topic: 'sourceCheck',
    scenario: 'Teaching lab',
    terms: 'university school learning',
  },
  electricity: {
    name: 'Energy & utilities',
    topic: 'schedule',
    scenario: 'Grid charging',
    terms: 'renewable power electricity battery batteries',
  },
  environment: {
    name: 'Environment & climate',
    topic: 'alignment',
    scenario: 'Field instrument',
    terms: 'sustainability science environmental monitoring waste',
  },
  food: {
    name: 'Food & beverage',
    topic: 'schedule',
    scenario: 'Packing line',
    terms: 'processing batch packaging',
  },
  government: {
    name: 'Government & public services',
    topic: 'schedule',
    scenario: 'Repair crew',
    terms: 'municipality city policy administration',
  },
  health: {
    name: 'Healthcare',
    topic: 'schedule',
    scenario: 'Scanner bookings',
    terms: 'hospital health care medical radiology',
  },
  hospitality: {
    name: 'Hospitality & travel',
    topic: 'risk',
    scenario: 'Unused room',
    terms: 'hotel tourism booking',
    cost: 180,
    chance: 12,
  },
  insurance: {
    name: 'Insurance',
    topic: 'risk',
    scenario: 'Storm claim',
    terms: 'actuarial liability catastrophe',
    cost: 25000,
    chance: 3,
  },
  it: {
    name: 'IT, software & cloud',
    topic: 'schedule',
    scenario: 'Accelerator queue',
    terms: 'data center artificial intelligence ai machine learning gpu tech technology computing',
  },
  logistics: {
    name: 'Logistics & transportation',
    topic: 'schedule',
    scenario: 'Loading dock',
    terms: 'supply chain trucks freight delivery warehouse shipping rail',
  },
  manufacturing: {
    name: 'Manufacturing',
    topic: 'printPlan',
    scenario: 'Printed bracket',
    terms: 'industrial factory production printing additive mechanical engineering',
  },
  media: {
    name: 'Media & entertainment',
    topic: 'schedule',
    scenario: 'Animation rendering',
    terms: 'film gaming broadcasting publishing',
  },
  mining: {
    name: 'Mining & metals',
    topic: 'schedule',
    scenario: 'Vehicle charging',
    terms: 'resources extraction mine',
  },
  nonprofit: {
    name: 'Nonprofits & social services',
    topic: 'schedule',
    scenario: 'Outreach van',
    terms: 'charities charity social work ngo',
  },
  oil: {
    name: 'Oil & gas',
    topic: 'risk',
    scenario: 'Pump shutdown',
    terms: 'petroleum pipeline refinery downtime',
    cost: 40000,
    chance: 5,
  },
  pharma: {
    name: 'Pharma & life sciences',
    topic: 'material',
    scenario: 'Molecular fragment',
    terms: 'pharmaceutical biotechnology biotech medicine drug',
  },
  services: {
    name: 'Professional & business services',
    topic: 'schedule',
    scenario: 'Staff allocation',
    terms: 'law legal consulting human resources hr staffing administrative support',
  },
  property: {
    name: 'Real estate & property',
    topic: 'risk',
    scenario: 'Unit vacancy',
    terms: 'rent housing development leasing',
    cost: 1500,
    chance: 8,
  },
  research: {
    name: 'Research & photonics',
    topic: 'sourceCheck',
    scenario: 'Source verification',
    terms: 'science optics physics laboratory quantum',
  },
  retail: {
    name: 'Retail & e-commerce',
    topic: 'risk',
    scenario: 'Stockout',
    terms: 'consumer goods commerce store sales demand inventory',
    cost: 320,
    chance: 15,
  },
  chips: {
    name: 'Semiconductors & electronics',
    topic: 'material',
    scenario: 'Chip design',
    terms: 'hardware devices electronic electron chip',
  },
  sports: {
    name: 'Sports & recreation',
    topic: 'schedule',
    scenario: 'Shared ground',
    terms: 'fitness leisure teams sports',
  },
  telecom: {
    name: 'Telecommunications',
    topic: 'alignment',
    scenario: 'Fiber link',
    terms: 'network communication optical telecom fibre',
  },
  water: {
    name: 'Water & sanitation',
    topic: 'schedule',
    scenario: 'Treatment pump',
    terms: 'water utility tanks waste',
  },
  wholesale: {
    name: 'Wholesale & distribution',
    topic: 'risk',
    scenario: 'Late delivery',
    terms: 'vendor supplier commerce distributor',
    cost: 600,
    chance: 10,
  },
}
export const industries = (Object.keys(sectors) as Sector[]).sort((a, b) =>
  sectors[a].name.localeCompare(sectors[b].name, 'en'),
)
export function searchIndustry(q: string) {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '')
  return industries.filter((id) => {
    const entry = sectors[id]
    return clean([entry.name, entry.scenario, entry.terms, lessons[entry.topic].tag].join(' ')).includes(
      clean(q),
    )
  })
}
export type Course = Topic | Sector
export function subject(id: Course): Topic {
  return id in sectors ? sectors[id as Sector].topic : (id as Topic)
}
export const pageOf = (id: Course): Page =>
  id === 'basics' ? 'foundation' : id in sectors ? 'industry' : 'use-case'
export function cues(id: Course) {
  const topic = subject(id)
  const lines = (key: Course) =>
    speech[key].map((text, i) => {
      const [audio, length] = (recordings as Record<string, number[][]>)[key][i]
      return { text, audio, length, step: i }
    })
  const list = lines(topic)
  if (topic !== id) {
    const [intro, verdict] = lines(id)
    list.unshift({ ...intro, step: -1 })
    list.push({ ...verdict, step: 5 })
  }
  let end = 0
  return list.map((cue) => {
    const start = end
    end = Math.round((end + cue.length) * 10) / 10
    return { ...cue, start, end }
  })
}
