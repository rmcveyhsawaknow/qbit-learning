import { chapters } from '../lesson/script'
import { btn, icon, type Icon } from './common'
const control = (id: string, name: string, k: Icon) => btn(id, name, icon(k))
const jump = (id: string, k: Icon) =>
  btn(
    id,
    (id === 'back' ? 'Back' : 'Forward') + ' 10 seconds',
    icon(k) + '<small>10</small>',
    'class="jump"',
  )
export const shell = `
<header>
 <button class="brand" data-do="tracks" aria-label="Choose a learning track" aria-haspopup="dialog"><img src="${import.meta.env.BASE_URL}mark.svg" alt=""><span>From Qubit to Part<small>Learning tracks ${icon('ChevronRight')}</small></span></button>
 <nav class="depth" aria-label="Lesson depth">
 ${btn('story', 'Story', icon('BookOpen') + 'Story', 'aria-pressed="true"')}${btn('math', 'Math', icon('Sigma') + 'Math')}${btn('code', 'Code', icon('CodeXml') + 'Code')}
  ${btn('guide', 'Guide', icon('GraduationCap') + 'Guide')}</nav>
 <div class="tools">${btn('workshop', 'Photon lab', icon('FlaskConical') + '<span>Lab</span>')}${btn('explore', 'Explore', icon('Compass') + '<span>Explore</span>')}<i></i>${btn('index', 'Index', icon('List') + '<span>Index</span>')}</div>
</header>
<div id="workspace">
 <main>
 <section id="titlebar"><div><button data-do="index" class="eyebrow" aria-label="Choose chapter"></button><h1></h1></div>
  <div id="scene-tools"></div>
 </section>
 <div id="stage">
  <div class="floor"></div><div class="glow"></div>
  <canvas aria-label="Interactive 3D experiment" role="img"></canvas>
  <div id="labels"></div>
 </div>
 <div id="caption-wrap"><div id="caption" aria-live="off"></div><div id="finish"></div></div>
 </main>
 <aside hidden aria-label="Lesson inspector"><div class="aside-top"><h2></h2>${control('close', 'Close panel', 'X')}</div><div id="panel"></div></aside>
</div>
<footer>
 <div class="scrub">
 <div class="bar"><div id="played"></div>${chapters
   .slice(1)
   .map((c) => `<i style="left:${c.start / 9.6}%"></i>`)
   .join('')}<b id="head"></b></div>
 <input aria-label="Lesson time" type="range" id="timeline" min="0" max="960" step="0.01" value="0"><output hidden id="preview"></output>
 </div>
 <div class="transport"><div class="primary">
 ${control('prev', 'Previous chapter', 'SkipBack')}${jump('back', 'RotateCcw')}${btn('play', 'Play', icon('Play'), 'class="play"')}${jump('forward', 'RotateCw')}${control('next', 'Next chapter', 'SkipForward')}
 <div class="time"><span id="elapsed">00:00</span><span> / 16:00</span></div>
 ${control('again', 'Replay this beat', 'Repeat')}
 </div>
 <div id="sound-status" role="status"></div>
 <div class="secondary">
 ${control('voice', 'Narration', 'Volume2')}<label class="voice-menu" title="Choose narration">
<select id="voice-choice" aria-label="Choose narration"><option value="studio">Calm voice</option><option value="device">Device voice</option><option value="silent">Captions only</option></select></label>${control('cc', 'Captions', 'Captions')}
 <label class="speed"><span>1×</span><select aria-label="Playback speed">${[0.5, 0.75, 1, 1.25, 1.5, 2, 4].map((n) => `<option ${n === 1 ? 'selected' : ''} value="${n}">${n}×</option>`).join('')}</select></label>
 ${control('help', 'Keyboard shortcuts', 'Keyboard')}${control('full', 'Fullscreen', 'Maximize')}
 </div></div>
</footer>
<div id="resume" hidden></div><div role="status" id="notice"></div>`
