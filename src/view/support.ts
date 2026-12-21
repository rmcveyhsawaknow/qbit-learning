import { icon } from './common'
import guide from './quick-help.html?raw'
import './support.css'

const topics = [
  ['help', 'Help', 'CircleHelp'],
  ['qa', 'Q&A', 'MessagesSquare'],
  ['usage', 'Stats', 'ChartColumn'],
] as const

export const supportLinks = `<nav class="support-links" aria-label="Help and community">
  ${topics.map(([key, label, glyph]) => `<button type="button" data-resource="${key}" aria-haspopup="dialog">${icon(glyph)}${label}</button>`).join('')}
</nav>`

export const privacyNotice = `<div class="count-notice">
  <span>Public counts share your IP with Count API.</span>
  <button type="button" data-opt-out>Opt out</button>
</div>`

const issues = 'https://github.com/rmcveyhsawaknow/qbit-learning/issues'
const welcome = 'https://rmcveyhsawaknow.github.io/qbit-learning/'
const external = 'target="_blank" rel="noopener noreferrer"'

// One persistent dialog keeps status, preferences and live totals intact
// even when an inspector or a short lesson replaces its own markup.
export function createSupport(pauseForContext: () => string) {
  const dialog = document.createElement('dialog')
  dialog.id = 'support'
  dialog.setAttribute('aria-label', 'Help, questions and public statistics')
  dialog.innerHTML = `
    <div class="support-head">
      <nav aria-label="Resources">${topics.map(([key, label, glyph]) => `<button data-topic="${key}" aria-controls="topic-${key}">${icon(glyph)}${label}</button>`).join('')}</nav>
      <button id="close-support" aria-label="Close resources">${icon('X')}</button>
    </div>
    <div class="support-content">
      <section id="topic-help">
        <div class="label">Quick guide</div><h2>Using the app</h2>
        ${guide}
        <p class="support-more">Still stuck? <button data-topic="qa">Ask a question ${icon('ArrowRight')}</button></p>
        <a href="${welcome}#quick-start" ${external}>Quick start and offline download ↗</a>
      </section>
      <section id="topic-qa">
        <div class="label">Questions &amp; feedback</div><h2>What made you curious?</h2>
        <p>Ask about a result, suggest an example or tell us where you got stuck.</p>
        <div class="support-context"><small>Current location</small><strong></strong></div>
        <ol>
          <li>Check <a href="${issues}?q=is%3Aissue" ${external}>existing questions and answers</a> for the same topic.</li>
          <li>Sign in to GitHub and open the feedback form. We’ll fill in the location shown above.</li>
          <li>Describe your question or what you expected. Issues are public, so remove personal details and confidential work before submitting.</li>
        </ol>
        <a class="support-cta" id="ask-question" ${external}>Ask a question or give feedback ${icon('ArrowUpRight')}</a>
      </section>
      <section id="topic-usage">
        <div class="label">Public statistics</div><h2>How often is it used?</h2>
        <p>This edition does not record activity. Visit the public site to see welcome views, lesson views and offline download clicks.</p>
        <a class="support-cta" href="${welcome}#usage" ${external}>View public totals ${icon('ArrowUpRight')}</a>
      </section>
    </div>`
  const hosted = document.querySelector('#hosted-stats #usage')
  if (hosted) dialog.querySelector('#topic-usage')!.replaceChildren(hosted)
  document.body.append(dialog)
  const tabs = dialog.querySelectorAll<HTMLButtonElement>('nav [data-topic]')
  function show(topic: string) {
    for (const tab of tabs) {
      const active = tab.dataset.topic === topic
      tab.setAttribute('aria-pressed', String(active))
      dialog.querySelector<HTMLElement>('#topic-' + tab.dataset.topic)!.hidden = !active
    }
    if (!dialog.open) {
      const context = pauseForContext()
      dialog.querySelector('.support-context strong')!.textContent = context
      dialog.querySelector<HTMLAnchorElement>('#ask-question')!.href =
        issues + '/new?template=feedback.yml&location=' + encodeURIComponent(context)
      dialog.showModal()
    }
    dialog.querySelector<HTMLElement>('nav [aria-pressed=true]')!.focus({ preventScroll: true })
    dialog.querySelector('.support-content')!.scrollTop = 0
    if (topic === 'usage') hosted?.dispatchEvent(new Event('show-totals'))
  }
  document.addEventListener('click', (event) => {
    const target = (event.target as Element).closest<HTMLElement>(
      '[data-resource], #support [data-topic], #close-support',
    )
    if (!target) return
    if (target.id === 'close-support') dialog.close()
    else show(target.dataset.resource ?? target.dataset.topic!)
  })
  return dialog
}
