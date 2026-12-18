// The visitor's own Gemini key. It lives in sessionStorage, so it is gone when the tab is closed.
const STORAGE_KEY = 'docuweb_gemini_key'
let current = ''
try { current = sessionStorage.getItem(STORAGE_KEY) || '' } catch { /* storage is blocked: keep it in memory */ }

export const getGeminiKey = () =>
  current || (import.meta.env.DEV && import.meta.env.VITE_GEMINI_API_KEY) || ''

export const setGeminiKey = (key) => {
  current = key
  try {
    if (key) sessionStorage.setItem(STORAGE_KEY, key)
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch { /* storage is blocked: keep it in memory */ }
}
