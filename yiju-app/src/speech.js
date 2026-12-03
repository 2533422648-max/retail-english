const UNSUPPORTED = "这台手机暂时不能朗读。"
const FAILED = "没读出来。再点一次「听一遍」。"

export function speechAvailable() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  )
}

function englishVoice(voices) {
  const english = voices.filter((voice) => /^en([-_]|$)/i.test(voice.lang))
  const score = (voice) => {
    let value = 0
    if (/en-US/i.test(voice.lang)) value += 5
    else if (/en-GB/i.test(voice.lang)) value += 4
    else value += 3
    if (voice.localService) value += 1
    if (/samantha|aaron|nicky|daniel|karen|moira|google/i.test(voice.name)) value += 2
    if (/compact|novelty|whisper/i.test(voice.name)) value -= 3
    return value
  }
  english.sort((a, b) => score(b) - score(a))
  return english[0] || null
}

export function prepareVoices() {
  if (!speechAvailable()) return
  try {
    window.speechSynthesis.getVoices()
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      window.speechSynthesis.getVoices()
    })
  } catch {
    /* a missing voice list should not block the rest of the app */
  }
}

export function stopSpeaking() {
  if (!speechAvailable()) return
  const synth = window.speechSynthesis
  try {
    if (synth.speaking || synth.pending) synth.cancel()
  } catch {
    /* ignore */
  }
}

export function speakEnglish(sentence, button) {
  if (!speechAvailable()) return { ok: false, message: UNSUPPORTED }
  const synth = window.speechSynthesis
  try {
    if (synth.speaking || synth.pending) {
      synth.cancel()
      if (button) button.textContent = "听一遍"
      return { ok: true, stopped: true }
    }
    const utter = new SpeechSynthesisUtterance(sentence)
    utter.lang = "en-US"
    utter.rate = 0.9
    utter.pitch = 1
    const voice = englishVoice(synth.getVoices())
    if (voice) {
      try {
        utter.voice = voice
        if (voice.lang) utter.lang = voice.lang
      } catch {
        utter.lang = "en-US"
      }
    }
    utter.onend = () => {
      if (button?.isConnected) button.textContent = "听一遍"
    }
    utter.onerror = (event) => {
      if (button?.isConnected) button.textContent = "听一遍"
      const reason = event?.error
      if (reason === "canceled" || reason === "interrupted") return
      showSpeechNote(button, FAILED)
    }
    if (button) {
      button.textContent = "正在读"
      button.closest(".model-block")?.querySelector(".speech-note")?.remove()
    }
    synth.resume()
    synth.speak(utter)
    return { ok: true }
  } catch {
    if (button) button.textContent = "听一遍"
    return { ok: false, message: FAILED }
  }
}

export function showSpeechNote(button, message) {
  const block = button?.closest?.(".model-block")
  if (!block) return
  let note = block.querySelector(".speech-note")
  if (!note) {
    note = document.createElement("p")
    note.className = "speech-note"
    block.append(note)
  }
  note.textContent = message
}
