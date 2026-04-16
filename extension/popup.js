const toggle = document.getElementById('toggle')
const statusText = document.getElementById('status')
const language = document.getElementById('language')

let isRunning = false

toggle.addEventListener('change', async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  })

  if (toggle.checked) {
    isRunning = true

    statusText.innerText = 'Running...'
    statusText.classList.add('active')

    chrome.tabs.sendMessage(tab.id, {
      action: 'START_TRANSLATION',
      lang: language.value,
    })
  } else {
    isRunning = false

    statusText.innerText = 'Stopped'
    statusText.classList.remove('active')

    chrome.tabs.sendMessage(tab.id, {
      action: 'STOP_TRANSLATION',
    })
  }
})

// 🔥 Language change live update
language.addEventListener('change', async () => {
  if (!isRunning) return

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  })

  chrome.tabs.sendMessage(tab.id, {
    action: 'START_TRANSLATION',
    lang: language.value,
  })
})
