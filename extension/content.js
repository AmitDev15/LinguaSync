let intervalId = null
let currentLang = 'hi'
let lastText = ''
let requestId = 0
let lastRendered = ''
const cache = {}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'START_TRANSLATION') {
    currentLang = msg.lang || 'hi'
    startTranslation()
    // enableFocusMode()
  }

  if (msg.action === 'STOP_TRANSLATION') {
    stopTranslation()
  }
})

function startTranslation() {
  if (intervalId) return

  let timeout
  let lastSeen = Date.now()

  intervalId = setInterval(() => {
    const el = document.querySelector('.ytp-caption-segment')

    if (!el) return

    lastSeen = Date.now()

    const text = el.innerText.trim()

    if (!text || text === lastText) return

    lastText = text

    clearTimeout(timeout)

    timeout = setTimeout(() => {
      processText(text)
    }, 200)
  }, 300)

  // Auto hide when no captions
  setInterval(() => {
    if (Date.now() - lastSeen > 2000) {
      const box = document.getElementById('linguasync-box')
      if (box) box.classList.remove('show')
    }
  }, 500)
}

function stopTranslation() {
  clearInterval(intervalId)
  intervalId = null

  const box = document.getElementById('linguasync-box')
  if (box) box.remove()

  const overlay = document.getElementById('focus-overlay')
  if (overlay) overlay.remove()
}

async function processText(text) {
  const currentRequest = ++requestId

  showOverlay('Translating...')

  try {
    const translated = await translate(text, currentLang)

    if (currentRequest !== requestId) return

    if (translated === lastRendered) return
    lastRendered = translated

    showOverlay(translated)
  } catch (err) {
    console.error('Translation error:', err)
  }
}

async function translate(text, lang) {
  if (cache[text]) return cache[text]

  const res = await fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(
      text,
    )}`,
  )

  const data = await res.json()
  const translated = data[0].map((item) => item[0]).join('')

  cache[text] = translated
  return translated
}

function showOverlay(translated) {
  let box = document.getElementById('linguasync-box')

  if (!box) {
    box = document.createElement('div')
    box.id = 'linguasync-box'

    box.innerHTML = `
      <div class="line translated"></div>
    `

    document.body.appendChild(box)

    const style = document.createElement('style')
    style.innerHTML = `
      #linguasync-box {
        position: fixed;
        bottom: 10%;
        left: 50%;
        transform: translateX(-50%);
        max-width: 75%;
        text-align: center;
        z-index: 999999;

        padding: 16px 20px;
        border-radius: 16px;

        background: rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(14px);

        border: 1px solid rgba(255,255,255,0.08);

        opacity: 0;
        transition: all 0.3s ease;
      }

      #linguasync-box.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      .line {
        margin: 4px 0;
        line-height: 1.5;
        white-space: pre-line;
      }

      .translated {
        font-size: 20px;
        font-weight: 600;

        background: linear-gradient(90deg, #ffffff, #06b6d4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;

        text-shadow: 0 0 10px rgba(6,182,212,0.6);
      }

      .word {
        opacity: 0;
        transition: opacity 0.2s ease;
      }
    `
    document.head.appendChild(style)
  }

  const transEl = box.querySelector('.translated')

  if (transEl.innerText === translated) return

  box.classList.remove('show')

  setTimeout(() => {
    transEl.innerText = formatText(translated)
    animateWords(transEl)
    box.classList.add('show')
  }, 120)
}

function formatText(text) {
  const words = text.split(' ')
  if (words.length <= 6) return text

  const mid = Math.ceil(words.length / 2)
  return words.slice(0, mid).join(' ') + '\n' + words.slice(mid).join(' ')
}

function animateWords(element) {
  const words = element.innerText.split(' ')
  element.innerHTML = words
    .map((word) => `<span class="word">${word}</span>`)
    .join(' ')

  const spans = element.querySelectorAll('.word')

  spans.forEach((span, i) => {
    setTimeout(() => {
      span.style.opacity = 1
    }, i * 80)
  })
}

// function enableFocusMode() {
//   let overlay = document.getElementById('focus-overlay')

//   if (!overlay) {
//     overlay = document.createElement('div')
//     overlay.id = 'focus-overlay'

//     overlay.style.position = 'fixed'
//     overlay.style.top = 0
//     overlay.style.left = 0
//     overlay.style.width = '100%'
//     overlay.style.height = '100%'
//     overlay.style.background = 'rgba(0,0,0,0.4)'
//     overlay.style.zIndex = '999998'

//     // 🔥 IMPORTANT FIX (allows video interaction)
//     overlay.style.pointerEvents = 'none'

//     document.body.appendChild(overlay)
//   }
// }
