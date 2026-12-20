// The six sockets represent compatible optical modules on a mounted breadboard.
// Only accepted heralded events are modeled. Wavelengths describe a teaching kit.
export const stations = [
  {
    name: 'Source',
    role: 'Start with a single horizontally polarized photon. A separate herald signal tells the counter when to look.',
    options: ['810 nm heralded photon module', 'White LED with a dimmer'],
    correct: 0,
    why: 'An LED produces random photon numbers and no herald. Choose the specialist source with a trigger output.',
  },
  {
    name: 'Prepare',
    role: 'Split the weight between horizontal (0) and vertical (1) while keeping both paths coherent. We need a reversible rotation.',
    options: ['Absorbing sheet polarizer', '810 nm half-wave plate on a rotation mount'],
    correct: 1,
    why: 'An absorbing polarizer discards part of the input. The half-wave plate rotates the input without that projection.',
  },
  {
    name: 'Phase',
    role: 'Delay the vertical component relative to the horizontal one without dimming it. Choose a tunable plate for this wavelength.',
    options: ['810 nm variable phase retarder', 'Neutral density filter'],
    correct: 0,
    why: 'A neutral filter reduces intensity. A retarder changes the relative phase between the two polarizations.',
  },
  {
    name: 'Read basis',
    role: 'Let the same instrument measure Z directly or X after a Hadamard. We need a removable plate matched to our 810 nm source.',
    options: ['1550 nm telecom half-wave plate', '810 nm half-wave plate on a flip mount'],
    correct: 1,
    why: 'A plate specified at 1550 nm need not give a half-wave delay at 810 nm. Match the design wavelength.',
  },
  {
    name: 'Route',
    role: 'Send horizontal light to port 0 and vertical light to port 1. The exit port must carry the answer.',
    options: ['Non-polarizing 50/50 splitter', '810 nm polarizing splitter cube'],
    correct: 1,
    why: 'An ordinary 50/50 splitter makes a random path choice for either input. Choose the cube that sorts polarizations.',
  },
  {
    name: 'Count',
    role: 'Resolve individual detections at both ports and match their arrival times with the source herald. A host computer records the coincidences.',
    options: ['Two silicon single-photon counters + time tagger', 'Camera + optical power meter'],
    correct: 0,
    why: 'Average power cannot label individual heralded trials. Single-photon modules and a time tagger can register the matching events.',
  },
] as const
export function installed(kit: number[], i: number) {
  return kit[i] === stations[i].correct
}
export function complete(kit: number[]) {
  return stations.every((_, i) => installed(kit, i))
}
export function equipment(kit: number[]) {
  if (!complete(kit)) throw Error('Install all six modules first.')
  return stations.map((s, i) => ({ station: s.name, part: s.options[kit[i]] }))
}
