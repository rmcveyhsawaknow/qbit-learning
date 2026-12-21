import tracks from '../math/tracks.ts?raw'
import optical from '../lab/job.ts?raw'
import applications from '../math/applications.ts?raw'
import beam from '../math/beam.ts?raw'
import quantum from '../math/quantum.ts?raw'
import solver from '../math/solver.ts?raw'
import state from '../lesson/state.ts?raw'
import { escape } from './common'
export const sources: Record<string, { name: string; body: string }> = {}
for (const [file, src] of Object.entries({
  'math/beam': beam,
  'lab/job': optical,
  'math/applications': applications,
  'math/tracks': tracks,
  'math/quantum': quantum,
  'math/solver': solver,
  'lesson/state': state,
})) {
  for (const match of src.matchAll(/\/\/ @show (\w+)\n([\s\S]*?)\/\/ @end/g)) {
    const start = src.slice(0, match.index).split('\n').length + 1
    sources[match[1]] = { name: 'src/' + file + '.ts · ' + start, body: match[2].trimEnd() }
  }
}
export const highlight = (s: string) =>
  escape(s).replace(
    /(\/\/[^\n]*)|\b(const|for|of|new|let|return|export|function|if|while|else|null|number|boolean)\b|(\b\d+\b)/g,
    (_, comment, kw, n) =>
      comment ? '<em>' + comment + '</em>' : kw ? '<b>' + kw + '</b>' : '<i>' + n + '</i>',
  )
