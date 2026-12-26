import { API_URL, IMAGE_TO_TEXT_API_URL, NGROK_HEADERS } from './config.js'

function toFormData(fields) {
  const formData = new FormData()
  for (const [key, value] of Object.entries(fields)) formData.append(key, value)
  return formData
}

async function postForm(url, fields, options) {
  let response
  try {
    response = await fetch(url, { method: 'POST', body: toFormData(fields), ...options })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Could not reach the API. Please make sure the server is running.', {
      cause: error,
    })
  }

  // ngrok serves HTML when the tunnel is offline or shows its warning page.
  if (response.headers.get('content-type')?.includes('text/html')) {
    throw new Error('The API may be unavailable: it returned a web page instead of data. Please try again.')
  }
  if (!response.ok) {
    throw new Error(`Server error: ${response.status} ${response.statusText}`.trim())
  }
  return response.json()
}

/** POST /generate. Resolves to a PNG data URL. */
export async function generateImage(fields, { signal } = {}) {
  const data = await postForm(`${API_URL}/generate`, fields, { headers: NGROK_HEADERS, signal })
  if (!data.image) throw new Error(data.error || 'Image generation failed.')
  return `data:image/png;base64,${data.image}`
}

/** POST /image-to-text. Resolves to { text, question }. */
export async function describeImage({ image, question, maxLength }, { signal } = {}) {
  const data = await postForm(
    `${IMAGE_TO_TEXT_API_URL}/image-to-text`,
    { image, question, max_length: maxLength },
    { signal },
  )
  if (!data.text) throw new Error(data.error || 'Failed to analyze image. No text returned.')
  return { text: data.text, question: data.question ?? question }
}
