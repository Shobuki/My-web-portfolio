// components/LenisProvider.tsx
'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export default function LenisProvider() {
  useEffect(() => {
    // Disable Lenis on small screens to avoid scroll lock on mobile
    if (typeof window !== 'undefined') {
      const isSmall = window.matchMedia('(max-width: 767px)').matches
      if (isSmall) return
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.25,
      orientation: 'vertical',
    })

    let frameId: number | null = null

    const raf = (time: number) => {
      frameId = null
      lenis.raf(time)

      if (lenis.isScrolling) {
        frameId = requestAnimationFrame(raf)
      }
    }

    const startRaf = () => {
      if (frameId === null && !document.hidden) {
        frameId = requestAnimationFrame(raf)
      }
    }

    const stopRaf = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
        frameId = null
      }
    }

    const removeVirtualScrollListener = lenis.on('virtual-scroll', startRaf)
    const onVisibilityChange = () => {
      if (document.hidden) stopRaf()
      else if (lenis.isScrolling) startRaf()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      removeVirtualScrollListener()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      stopRaf()
      lenis.destroy()
    }
  }, [])

  return null
}
