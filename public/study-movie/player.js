// 모든 공부 영상이 함께 쓰는 재생기와 그림 도구. 쓰는 법은 docs/publishing/study-movie-guide.md
const $ = (id) => document.getElementById(id)

// ── 움직임: 장면의 진행도 p(0~1)를 받아 쓴다 ──
const ease = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v) }
const seg = (p, from, to) => ease((p - from) / (to - from))
const pop = (p, from) => { const v = (p - from) / 0.09; return v <= 0 ? 0 : v < 1 ? v * 1.15 : 1 + 0.15 * Math.max(0, 2 - v) }
const chat = (p) => 0.35 + 0.35 * Math.sin(p * 70)

// ── 그림: 960×540 화면에 놓을 SVG 조각 ──
const INK = '#17191c'
const at = (x, y, size, body) => `<g transform="translate(${x} ${y}) scale(${size})">${body}</g>`
const word = (x, y, text, size = 46, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}" style="font-family:'Black Han Sans','Malgun Gothic',sans-serif">${text}</text>`
const talk = (x, y, text, side = 0, tone = '#fff', ink = INK) => {
  const width = text.length * 38 + 64
  return `<path d="M${x + side * 40 - 18} ${y + 38}L${x + side * 70} ${y + 92}L${x + side * 40 + 24} ${y + 38}z" fill="${tone}"/><rect x="${x - width / 2}" y="${y - 48}" width="${width}" height="92" rx="30" fill="${tone}"/>${word(x, y + 14, text, 44, ink)}`
}
const sign = (x, y, size, text) => size <= 0 ? '' : at(x, y, size, `<rect x="-120" y="-62" width="240" height="124" rx="16" fill="#ffd400" stroke="${INK}" stroke-width="10"/>${word(0, 24, text, 70)}`)

const robotBody = (leg, skin, shade) => `<ellipse cy="102" rx="78" ry="12" fill="${INK}" opacity=".18"/><path d="M-32 66V98M32 66V98" stroke="${leg}" stroke-width="18" stroke-linecap="round"/><rect x="-74" y="-72" width="148" height="146" rx="46" fill="${skin}"/><path d="M28 -72a46 46 0 0 1 46 46v54a46 46 0 0 1-46 46c24-44 24-100 0-146z" fill="${shade}"/>`
const eyeBot = (x, y, size = 1, look = 0) => at(x, y, size, `<path d="M0 -70V-98" stroke="#0b2f73" stroke-width="8"/><circle cy="-104" r="11" fill="#ffd400"/>${robotBody('#0b2f73', '#2f74e6', '#0b57d0')}<circle r="52" fill="#fff"/><circle cx="${look * 18}" r="28" fill="${INK}"/><circle cx="${look * 18 + 9}" cy="-9" r="9" fill="#fff"/>`)
const mouthBot = (x, y, size = 1, open = 0.3, glassesY = null) => at(x, y, size, `${robotBody('#8a2f08', '#f97d32', '#dc5f16')}<circle cx="-28" cy="-24" r="12" fill="${INK}"/><circle cx="28" cy="-24" r="12" fill="${INK}"/><rect x="-42" y="${26 - open * 8}" width="84" height="${12 + open * 38}" rx="${6 + open * 16}" fill="#5a1a06"/><rect x="-28" y="${26 - open * 8}" width="56" height="${4 + open * 9}" fill="#fff"/>${glassesY == null ? '' : `<g transform="translate(0 ${glassesY})" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="7"><circle cx="-31" cy="-24" r="27"/><circle cx="31" cy="-24" r="27"/><path d="M-4 -24H4"/></g>`}`)

// ── 눌러 보기와 퀴즈 ──
const markPressed = (box, chosen) => [...box.children].forEach((button, i) => button.setAttribute('aria-pressed', i === chosen))
const makeButtons = (box, names, choose) => {
  box.innerHTML = names.map((name) => `<button>${name}</button>`).join('')
  ;[...box.children].forEach((button, i) => { button.onclick = () => choose(i) })
}

/** questions: [{ ask, choices, answer(0부터), why }] */
function makeQuiz(questions) {
  const results = {}
  const tellScore = () => { $('score').textContent = `${questions.length}문제 중 ${Object.values(results).filter(Boolean).length}개 맞혔어요` }
  questions.forEach(({ ask, choices, answer, why }, i) => {
    const card = document.createElement('div')
    card.className = 'q'
    card.innerHTML = `<p>${i + 1}. ${ask}</p><div class="btns"></div><div class="a" aria-live="polite"></div>`
    $('qs').append(card)
    const buttons = card.querySelector('.btns')
    makeButtons(buttons, choices, (chosen) => {
      markPressed(buttons, chosen)
      results[i] = chosen === answer
      card.querySelector('.a').textContent = (results[i] ? '맞아요! ' : '다시 생각해 봐요. ') + why
      tellScore()
    })
  })
  tellScore()
}

// ── 영상 ──
/** scenes: [{ title, line, draw(p) }], voice: true면 voice/01.mp3부터 장면 순서대로 튼다 */
function startMovie({ scenes, voice = false }) {
  const SCENE_SECONDS = 5
  const SLIDE_SECONDS = 0.45
  const LONGEST_VOICE_MS = 12000
  const total = scenes.length * SCENE_SECONDS
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches

  $('player').innerHTML = `<div class="screen"><div id="stage"></div><button id="bigplay">▶ 재생</button><div class="caption"><b id="cap"></b><span id="sub"></span></div></div>
<input id="seek" type="range" min="0" max="1000" value="0" aria-label="영상 위치">
<div class="ctrl"><div class="btns"><button id="play">재생</button>${voice ? '<button id="sound" aria-pressed="true">목소리 끄기</button>' : ''}</div><div class="btns" id="chips" role="group" aria-label="장면 고르기"></div></div>`
  $('chips').innerHTML = scenes.map((scene, i) => `<button aria-label="${i + 1}번 장면 ${scene.title}">${i + 1}</button>`).join('')

  let time = 0, lastTick = 0, playing = false, shownScene = -1, sceneStartedAt = 0, soundOn = voice
  const talker = new Audio() // 아이폰은 처음 누른 소리 하나만 이어서 틀 수 있어 하나로 돌려 쓴다
  const isTalking = () => !talker.paused && !talker.ended

  function speakScene(i) {
    talker.pause()
    if (!soundOn) return
    talker.src = `voice/${String(i + 1).padStart(2, '0')}.mp3`
    talker.play().catch(() => {})
  }

  function drawActors(i, p) {
    const slide = ease((time - i * SCENE_SECONDS) / SLIDE_SECONDS)
    if (!playing || calm || i === 0 || slide >= 1) return scenes[i].draw(p)
    return `<g transform="translate(${-960 * slide} 0)">${scenes[i - 1].draw(1)}</g><g transform="translate(${960 * (1 - slide)} 0)">${scenes[i].draw(p)}</g>`
  }

  function showScene(i) {
    shownScene = i
    sceneStartedAt = performance.now()
    $('cap').textContent = scenes[i].title
    $('sub').textContent = scenes[i].line
    markPressed($('chips'), i)
    if (playing) speakScene(i)
  }

  function drawFrame() {
    const i = Math.min(scenes.length - 1, Math.floor(time / SCENE_SECONDS))
    const progress = !playing && time === 0 ? 0.8 : Math.min(1, (time - i * SCENE_SECONDS) / SCENE_SECONDS)
    $('stage').innerHTML = `<svg viewBox="0 0 960 540" role="img" aria-label="${scenes[i].line}"><rect x="-400" width="1760" height="540" fill="#cfeaff"/><circle cx="90" cy="70" r="150" fill="#e6f5ff"/><circle cx="860" cy="40" r="190" fill="#e6f5ff"/><rect x="-400" y="470" width="1760" height="70" fill="#8fbfe2"/><rect x="-400" y="470" width="1760" height="10" fill="#b4d8f0"/>${drawActors(i, progress)}</svg>`
    $('seek').value = time / total * 1000
    if (i !== shownScene) showScene(i)
    $('bigplay').hidden = playing || (time > 0 && time < total)
    $('bigplay').textContent = time >= total ? '다시 보기' : '▶ 재생'
    $('play').textContent = playing ? '잠깐 멈춤' : '재생'
  }

  function tick(now) {
    if (!playing) return
    time = Math.min(total, time + Math.max(0, Math.min(0.1, (now - lastTick) / 1000)))
    lastTick = now
    // 목소리가 장면보다 길면 말이 끝날 때까지 다음 장면으로 넘기지 않는다.
    const sceneEnd = (shownScene + 1) * SCENE_SECONDS - 0.01
    if (isTalking() && time > sceneEnd && now - sceneStartedAt < LONGEST_VOICE_MS) time = sceneEnd
    if (time >= total) { playing = false; talker.pause() }
    drawFrame()
    requestAnimationFrame(tick)
  }

  function togglePlay() {
    if (playing) { playing = false; talker.pause(); drawFrame(); return }
    if (time >= total) time = 0
    playing = true
    lastTick = performance.now()
    shownScene = -1
    drawFrame()
    requestAnimationFrame(tick)
  }

  function jumpTo(newTime) {
    time = Math.max(0, Math.min(total, newTime))
    shownScene = -1
    if (!playing) talker.pause()
    drawFrame()
  }

  $('play').onclick = $('bigplay').onclick = togglePlay
  // 그림을 누르면 멈춤↔재생. 장면을 넘기는 건 장면 번호와 진행 막대가 한다.
  // 그림(svg)을 프레임마다 새로 그려서 누른 곳과 뗀 곳이 다른 요소가 되므로 click은 오지 않는다. 뗄 때(pointerup)를 쓴다.
  $('stage').onpointerup = (event) => { if (event.button === 0) togglePlay() }
  $('seek').oninput = (event) => jumpTo(Number(event.target.value) / 1000 * total)
  ;[...$('chips').children].forEach((button, i) => { button.onclick = () => jumpTo(i * SCENE_SECONDS + (playing ? 0 : SCENE_SECONDS * 0.85)) })
  if (voice) $('sound').onclick = () => {
    soundOn = !soundOn
    $('sound').setAttribute('aria-pressed', soundOn)
    $('sound').textContent = soundOn ? '목소리 끄기' : '목소리 켜기'
    if (soundOn && playing) speakScene(shownScene)
    else talker.pause()
  }
  drawFrame()
}

/** 공부 글 안에 끼워졌을 때 높이와 밝은·어두운 색을 사이트에 맞춘다. */
function fitFrameToPage() {
  const frame = window.frameElement
  if (!frame) return
  const siteRoot = frame.ownerDocument.documentElement
  const matchTheme = () => { document.documentElement.dataset.theme = siteRoot.classList.contains('dark') ? 'dark' : 'light' }
  matchTheme()
  new MutationObserver(matchTheme).observe(siteRoot, { attributeFilter: ['class'] })
  // 틀 태그를 직접 고치면 사이트(React)가 처음 그린 화면과 달라져 오류가 나므로, 모양 규칙만 더한다.
  const heightRule = new frame.ownerDocument.defaultView.CSSStyleSheet()
  frame.ownerDocument.adoptedStyleSheets.push(heightRule)
  // scroll-padding-top: 위 링크(눌러 보기·퀴즈)로 이동했을 때 제목이 사이트의 고정 머리글 밑에 가려지지 않게 한다.
  new ResizeObserver(() => heightRule.replaceSync(`.prose-content .study-movie { height: ${document.body.offsetHeight}px } html { scroll-padding-top: 5rem }`)).observe(document.body)
  // 영상이 사이트 화면 한 장에 다 들어오도록, 틀 높이가 아닌 사이트 창 높이를 css에 알려 준다.
  const siteWindow = frame.ownerDocument.defaultView
  const tellScreenHeight = () => document.documentElement.style.setProperty('--screen-h', `${siteWindow.innerHeight}px`)
  tellScreenHeight()
  siteWindow.addEventListener('resize', tellScreenHeight)
  addEventListener('pagehide', () => {
    const { adoptedStyleSheets } = frame.ownerDocument
    adoptedStyleSheets.splice(adoptedStyleSheets.indexOf(heightRule), 1)
    siteWindow.removeEventListener('resize', tellScreenHeight)
  })
  // 화면 높이를 기준으로 그림을 줄이면 틀 높이와 서로 물려 계속 바뀐다.
  document.documentElement.classList.add('framed')
}
fitFrameToPage()
