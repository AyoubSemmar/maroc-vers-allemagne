/** Reads a short German text aloud with the browser's own voice. */
export function sayGerman(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'de-DE'
  u.rate = 0.82
  window.speechSynthesis.speak(u)
}
