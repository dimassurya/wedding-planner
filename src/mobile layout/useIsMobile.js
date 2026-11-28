import { ref } from 'vue'

// Breakpoint mengikuti CSS lama (max-width: 680px). Layout PC & HP dipisah,
// bukan responsif — di bawah breakpoint ini app render UI mobile sendiri.
export const MOBILE_BREAKPOINT = 680

// Singleton: satu listener untuk seluruh app.
const isMobile = ref(false)

if (typeof window !== 'undefined') {
  const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`)

  const sync = () => {
    const docW = document.documentElement?.clientWidth || Infinity
    const winW = window.innerWidth || Infinity
    const next = mq.matches || Math.min(docW, winW) <= MOBILE_BREAKPOINT
    if (isMobile.value !== next) isMobile.value = next
  }

  // Initial sync + re-check setelah viewport mobile/WebView/iOS PWA selesai settle
  sync()
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(sync)
  }
  setTimeout(sync, 60)
  setTimeout(sync, 250)
  setTimeout(sync, 600)

  if (mq.addEventListener) {
    mq.addEventListener('change', sync)
  } else if (mq.addListener) {
    mq.addListener(sync)
  }

  let _t
  const onResize = () => {
    clearTimeout(_t)
    _t = setTimeout(sync, 50)
  }

  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('orientationchange', () => setTimeout(sync, 100), { passive: true })
  window.addEventListener('pageshow', sync, { passive: true })
  window.addEventListener('load', sync, { passive: true })
  document.addEventListener('DOMContentLoaded', sync, { passive: true })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') sync()
  })
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', onResize, { passive: true })
  }
}

export function useIsMobile() {
  return isMobile
}
