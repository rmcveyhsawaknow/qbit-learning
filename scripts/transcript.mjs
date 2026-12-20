import { writeFile } from 'node:fs/promises'
import { beats, chapters } from '../src/lesson/script.ts'
import { duration, time } from '../src/lesson/clock.ts'

const directions = {
  bench: 'Frame the switch, Bloch sphere and signed wave sums.',
  bit: 'Set the switch and update its lamp and Boolean readout.',
  register: 'Highlight the definite two-bit pattern in the register.',
  sphere: 'Project the state and poles. Follow the preparation and Z probabilities.',
  chip: 'Cut to the two-level circuit schematic, control pulse and readout.',
  compare: 'Reveal independent batches in order. Keep exact odds beside the shot counts.',
  phase: 'Trace both contributions, the signed sum and the squared length for each output.',
  matrix: 'Link the gate rail to the state column and the executed matrix operation.',
  bell: 'Show the joint circuit and compare the two preparations in the selected basis.',
  arm: 'Frame the free span, point load, dashed unloaded outline, limit and displacement ruler.',
  section: 'Show signed stress about the neutral axis and the current geometric resistance.',
  mesh: 'Mark the eight elements, assembly blocks and retained tip pair.',
  sign: 'Match the earlier H close-up. Keep the signed ratio and zero probability in view.',
  fit: 'Follow trial directions, measured expectations and alignment cost.',
  overlay: 'Compare the reconstructed and direct curves. Separate final shot errors.',
  sweep: 'Highlight the selected layer count on the classical mass versus drop chart.',
  end: 'Hold on the lightest design passing both checks and the verification reminder.',
}
let markdown = '# From Qubit to Part\n\nEnglish transcript and stage directions · 16 minutes\n\n'
let vtt = 'WEBVTT\n\n'
for (const [j, b] of beats.entries()) {
  const end = beats[j + 1]?.at ?? duration
  const c = chapters.find((c) => c.id === b.chapter)
  if (b.at === c.start) markdown += '## ' + time(b.at) + ' · ' + c.title + '\n\n' + c.question + '\n\n'
  if (beats[j - 1]?.scene !== b.scene || b.at === c.start) markdown += '*' + directions[b.scene] + '*\n\n'
  markdown += '**' + time(b.at) + '** ' + b.text + '\n\n'
  vtt += b.id + '\n00:' + time(b.at) + '.000 --> 00:' + time(end) + '.000\n' + b.text + '\n\n'
}
await writeFile('docs/transcript.md', markdown.trimEnd() + '\n')
await writeFile('docs/english.vtt', vtt.trimEnd() + '\n')
console.log(beats.length + ' timed cues in ' + chapters.length + ' chapters')
