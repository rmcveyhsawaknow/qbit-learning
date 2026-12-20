import { time } from '../lesson/clock'
import { checks, type Guide } from '../lesson/guide'
import { chapters } from '../lesson/script'
import { btn, icon } from './common'

export function studyGuide(index: number, guide: Guide, atEnd: boolean) {
  const { id, title } = chapters[index],
    check = checks[id],
    picked = guide.answers[id]
  const answered = picked !== undefined,
    correct = picked === check.correct
  const next = chapters[index + 1]
  const feedback = answered
    ? '<div class="feedback ' +
      (correct ? 'good' : 'retry') +
      '"><b>' +
      (correct ? 'That’s right.' : 'Try another answer.') +
      '</b> ' +
      check.answers[picked][1] +
      '</div>'
    : ''
  return `<section class="guide">
    <div class="between"><span class="tag">Chapter ${index + 1} / ${chapters.length}</span><small>${guide.total} of ${chapters.length} correct</small></div>
    <div class="milestones" aria-hidden="true">${chapters.map((c, k) => '<i class="' + (guide.answers[c.id] === checks[c.id].correct ? 'done' : k === index ? 'here' : '') + '"></i>').join('')}</div>
    <h3>${title}</h3>
    ${atEnd ? '' : '<p>' + check.goal + '</p>'}
    <label class="guide-auto"><input type="checkbox" id="auto-check" ${guide.auto ? 'checked' : ''}> Pause for a check after each chapter</label>
    ${!atEnd ? btn('guide-resume', 'Continue watching', icon('Play') + ' Continue watching', 'class="return"') : ''}
    <fieldset><legend>Quick check</legend>
    <p>${check.question}</p>
    ${check.answers.map(([answer], n) => btn('answer-' + n, answer, '<b>' + String.fromCharCode(65 + n) + '</b>' + answer, 'aria-pressed="' + (picked === n) + '"')).join('')}
    <div aria-live="polite" id="explanation">${feedback}</div></fieldset>
    <div class="guide-actions">${answered ? btn('retry', 'Try again', 'Try again') : ''}
    ${btn('guide-next', next ? 'Continue to next chapter' : 'Finish film', (correct ? 'Continue' : 'Skip') + (next ? ' to chapter ' + (index + 2) : ' to finish') + icon('ArrowRight'), 'class="return"')}</div>
    <h3>Try it yourself</h3><p>${check.task}</p>
    <div class="choices">${btn('guide-try', 'Try the experiment', icon('Compass') + ' Try it')}${btn('guide-replay', 'Replay demonstration', icon('RotateCcw') + ' ' + time(check.at))}</div>
    <details><summary>Review all checks</summary>
    ${chapters.map(({ title, id }, k) => btn('review-' + k, title, '<time>' + (guide.answers[id] === checks[id].correct ? '✓' : k + 1) + '</time>' + title, 'class="row"')).join('')}
    ${btn('guide-clear', 'Reset all answers', 'Reset all answers')}</details></section>`
}
