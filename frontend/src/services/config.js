const trimSlash = (url) => url.replace(/\/+$/, '')

// Defaults match the original site: generation and auth go through the ngrok
// tunnel, captioning goes to the API on the local machine.
export const API_URL = trimSlash(
  import.meta.env.VITE_API_URL || 'https://unsinuous-mercedes-pseudopolitic.ngrok-free.dev',
)

export const IMAGE_TO_TEXT_API_URL = trimSlash(
  import.meta.env.VITE_IMAGE_TO_TEXT_API_URL || 'http://127.0.0.1:8000',
)

// Without this header ngrok answers with an HTML warning page.
export const NGROK_HEADERS = { 'ngrok-skip-browser-warning': 'true' }
