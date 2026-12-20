import { beats, chapters, atTime } from './script'
import { duration, time } from './clock'
export type Span = [number, number]
export const lanes = [
  'Information',
  'State',
  'Phase / interference',
  'Measurement',
  'Linear algebra',
  'Mechanics',
  'Manufacturing',
]
function concept(
  id: string,
  name: string,
  lane: number,
  aliases: string,
  definition: string,
  needs: string,
  spans: Span[],
) {
  return {
    id,
    name,
    lane,
    aliases,
    definition,
    needs: needs.split(' ').filter(Boolean),
    spans,
    returns: spans.map(([at, end]) => ({ at, end, beat: atTime(at).id })),
  }
}
export const concepts = [
  concept(
    'bit',
    'Classical bit',
    0,
    'Boolean register NOT switch true false random',
    'A definite zero or one. A hidden bit still has one value.',
    '',
    [
      [0, 8],
      [45, 100],
      [935, 939],
    ],
  ),
  concept(
    'qubit',
    'Qubit',
    1,
    'qbit quantum bit Bloch sphere superconducting circuit control pulse theta θ',
    'A two-level quantum system. A pure state is a unit vector of two complex amplitudes.',
    'bit',
    [
      [100, 160],
      [177, 225],
      [710, 730],
    ],
  ),
  concept(
    'ket',
    'Ket notation',
    1,
    '|ψ⟩ |ψ> ket psi Dirac |0⟩ |1⟩ alpha beta α β column',
    'A name in brackets for a state vector, such as ket zero.',
    'qubit',
    [
      [160, 194],
      [390, 416],
      [720, 730],
    ],
  ),
  concept(
    'superposition',
    'Superposition',
    1,
    'coherent combination plus minus |+⟩ |−⟩ normalization',
    'In the chosen basis, a coherent sum with more than one nonzero amplitude.',
    'ket',
    [
      [194, 225],
      [233, 267],
      [408, 441],
      [463, 481],
    ],
  ),
  concept(
    'born',
    'Born rule',
    3,
    'P(0) = |α|² P(1) = |β|² probability squared magnitude three quarters',
    'Square an amplitude’s magnitude to obtain its outcome probability.',
    'ket',
    [
      [203, 225],
      [337, 345],
      [720, 730],
    ],
  ),
  concept(
    'phase',
    'Relative phase',
    2,
    'phase phi φ π complex numbers relative sign global phase e^{iφ} minus',
    'The difference of the angles of two nonzero amplitudes. Half a turn reverses their relative sign.',
    'superposition',
    [
      [267, 300],
      [308, 315],
      [320, 374],
      [720, 755],
      [939, 952],
    ],
  ),
  concept(
    'measurement',
    'Measurement',
    3,
    'measurement readout Z X shots samples collapse ensemble mixture',
    'One measurement selects one result. Estimate probabilities with fresh copies.',
    'qubit',
    [
      [8, 34],
      [133, 142],
      [225, 267],
      [315, 345],
      [374, 390],
      [441, 455],
      [481, 505],
      [730, 755],
      [832, 862],
    ],
  ),
  concept(
    'interference',
    'Interference',
    2,
    'cancellation constructive destructive sum difference H P H P(0)=cos²(φ/2) P(1)=sin²(φ/2) cosine squared sine squared',
    'Add amplitudes before squaring. Contributions can reinforce or cancel each other.',
    'phase born',
    [
      [320, 374],
      [425, 433],
      [730, 755],
      [939, 952],
    ],
  ),
  concept(
    'h',
    'Hadamard gate',
    4,
    'H H² = I Hadamard one over square root of two matrix multiplication',
    'A reversible change of basis taking scaled sums and differences.',
    'superposition',
    [
      [300, 308],
      [320, 374],
      [390, 448],
      [490, 499],
      [730, 755],
    ],
  ),
  concept(
    'coherence',
    'Coherence',
    1,
    'decoherence ignored measurement hidden random mixed',
    'A stable phase relation lets alternatives interfere. A discarded Z measurement erases it here.',
    'phase measurement',
    [
      [258, 267],
      [374, 390],
      [481, 499],
    ],
  ),
  concept(
    'bell',
    'Entanglement',
    0,
    'Bell pair CNOT controlled X two qubits 2ⁿ',
    'A joint state that cannot be prepared as a mixture of independent products.',
    'h measurement',
    [
      [455, 481],
      [490, 505],
    ],
  ),
  concept(
    'mechanics',
    'Beam mechanics',
    5,
    'cantilever load E Young modulus Euler Bernoulli stiffness I = bh³/12 thickness cubed displacement deflection',
    'A slender beam carries a transverse load by bending. We assume small slopes and linear elasticity.',
    '',
    [
      [505, 560],
      [560, 635],
      [644, 710],
      [795, 832],
      [870, 935],
      [952, 960],
    ],
  ),
  concept(
    'stress',
    'Bending stress',
    5,
    'stress σ tension compression neutral axis moment 6Fa/(bh²) MPa',
    'Axial force per area. Positive means tension above the neutral axis.',
    'mechanics',
    [
      [560, 587],
      [596, 616],
      [635, 654],
    ],
  ),
  concept(
    'fem',
    'Finite elements',
    5,
    'FEM FEA mesh element assembly Ku = f K u equals f Hermite',
    'Join local stiffness equations at shared nodes, constrain the root and solve.',
    'mechanics',
    [
      [635, 684],
      [784, 805],
    ],
  ),
  concept(
    'slope',
    'Tip slope',
    5,
    'slope tilt ϑ dw/dx radians Lϑ',
    'Change of drop per length. Multiply by span to compare with displacement in millimeters.',
    'mechanics',
    [
      [644, 654],
      [693, 730],
      [784, 795],
    ],
  ),
  concept(
    'condense',
    'Static condensation',
    4,
    'Schur complement solve Kii Aq = d A q equals d stiffness matrix',
    'Eliminate interior coordinates by classical linear solves. Keep the tip equations.',
    'fem slope',
    [
      [684, 710],
      [764, 773],
      [784, 795],
    ],
  ),
  concept(
    'vqls',
    'Variational linear solver',
    4,
    'VQLS optimizer golden ratio objective residual cost lambda λ Ry γ atan2 X Z gamma hybrid',
    'Fit the direction using circuit expectations, then recover the physical scale classically.',
    'condense interference',
    [
      [710, 795],
      [795, 870],
      [945, 952],
    ],
  ),
  concept(
    'manufacturing',
    'Layer height',
    6,
    'FDM FFF fused deposition modeling fused filament fabrication print build Z layer height 0.20 mm',
    'Flat printing adds a fixed thickness per deposited layer.',
    'mechanics',
    [
      [542, 560],
      [870, 935],
      [952, 960],
    ],
  ),
  concept(
    'tolerance',
    'Thickness tolerance',
    6,
    'tolerance mass shortfall 0.10 mm coupon verification creep uncertainty',
    'Compare nominal thickness with a specific thinner case. This is not a reliability bound.',
    'manufacturing',
    [
      [551, 560],
      [897, 935],
      [952, 960],
    ],
  ),
]
export const lesson = { chapters, beats, concepts, duration }
export const findConcept = (id: string) => concepts.find((c) => c.id === id)!
export const active = (id: string, t: number) => findConcept(id).spans.some(([a, b]) => a <= t && t < b)
export function intersect(one: Span[], two: Span[]): Span[] {
  const result: Span[] = []
  for (const [a, b] of one)
    for (const [c, d] of two) {
      const lo = Math.max(a, c),
        hi = Math.min(b, d)
      if (lo < hi) result.push([lo, hi])
    }
  return result.sort((a, b) => a[0] - b[0])
}
const normalize = (s: string) => s.trim().toLowerCase().replace(/\s/g, '')
export function search(term: string) {
  const q = normalize(term)
  const rows = [
    ...concepts.flatMap((c) =>
      c.spans.map(([at], j) => ({
        at,
        title: c.name,
        text: j ? atTime(at).text : c.definition,
        id: c.id,
        tags: c.aliases + ' ' + c.definition,
      })),
    ),
    ...chapters.map((c) => ({ at: c.start, title: c.title, text: c.question, id: '', tags: '' })),
    ...beats.map((b) => ({
      at: b.at,
      title: chapters.find((c) => c.id === b.chapter)!.title,
      text: b.text,
      id: '',
      tags: '',
    })),
  ]
  const score = (r: (typeof rows)[number]) =>
    r.tags.toLowerCase().split(' ').includes(q) || normalize(r.title) === q
      ? 0
      : normalize(r.title).includes(q)
        ? 1
        : 2
  return rows
    .filter((r) => normalize([r.tags, r.title, r.text, time(r.at)].join(' ')).includes(q))
    .sort((a, b) => score(a) - score(b) || a.at - b.at)
}
