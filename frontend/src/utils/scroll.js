/** On stacked (small-screen) layouts, brings an element that starts off-screen into view. */
export function revealOnSmallScreens(element) {
  if (!element || element.getBoundingClientRect().top < window.innerHeight * 0.4) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}
