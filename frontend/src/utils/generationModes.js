export const SAMPLERS = [
  'Euler a',
  'Euler',
  'DDIM',
  'PLMS',
  'DPM++ 2M',
  'DPM++ 2M Karras',
  'DPM++ SDE',
]

export const DIMENSIONS = [512, 640, 768, 1024]

export const GENERATION_MODES = {
  txt2img: {
    id: 'txt2img',
    documentTitle: 'AI Image Generator',
    title: 'Generate Artwork',
    promptPlaceholder:
      "Describe your image, e.g. 'A dramatic landscape with volumetric lighting, cinematic, 8k resolution'",
    steps: { min: 1, max: 150 },
    cfgScale: { min: 0, max: 30, step: 0.1 },
    needsSourceImage: false,
    emptyHint: 'Enter a prompt and click Generate to create your first image',
    loadingText: 'Generating your masterpiece...',
  },
  img2img: {
    id: 'img2img',
    documentTitle: 'Image to Image - AI Image Generator',
    title: 'Transform Image',
    promptPlaceholder:
      "Describe the transformation you want, e.g. 'A dramatic landscape with volumetric lighting, cinematic colors'",
    steps: { min: 1, max: 100 },
    cfgScale: { min: 1, max: 20, step: 0.5 },
    needsSourceImage: true,
    emptyHint: 'Upload an image and click Generate to transform it',
    loadingText: 'Generating your image...',
  },
}

export const DEFAULT_SETTINGS = {
  prompt: '',
  negativePrompt: '',
  steps: 30,
  cfgScale: 7,
  width: 512,
  height: 512,
  sampler: 'DPM++ 2M Karras',
  denoisingStrength: 0.75,
  seed: '-1',
  batchSize: '1',
  iterations: '1',
}

/** Number inputs can be empty or out of range; the API rejects anything but an integer. */
function toInteger(value, { min, max, fallback }) {
  const number = Number.parseInt(value, 10)
  return Number.isNaN(number) ? fallback : Math.min(max, Math.max(min, number))
}

/** Maps form settings to the field names POST /generate expects. */
export function toRequestFields(mode, settings, sourceFile) {
  const fields = {
    prompt: settings.prompt,
    negative_prompt: settings.negativePrompt,
    steps: settings.steps,
    cfg_scale: settings.cfgScale,
    width: settings.width,
    height: settings.height,
    sampler_name: settings.sampler,
    seed: toInteger(settings.seed, { min: -1, max: 4294967295, fallback: -1 }),
    batch_size: toInteger(settings.batchSize, { min: 1, max: 8, fallback: 1 }),
    n_iter: toInteger(settings.iterations, { min: 1, max: 8, fallback: 1 }),
    mode,
  }
  if (mode === 'img2img') {
    fields.init_image = sourceFile
    fields.denoising_strength = settings.denoisingStrength
  }
  return fields
}
