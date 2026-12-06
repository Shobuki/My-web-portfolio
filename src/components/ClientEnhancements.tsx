'use client'

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), { ssr: false })
const Tetris = dynamic(() => import("@/components/tetris"), { ssr: false })
const LenisProvider = dynamic(() => import("@/components/LenisProvider"), { ssr: false })

export default function ClientEnhancements() {
  const [showTetris, setShowTetris] = useState(false)
  const [showLenis, setShowLenis] = useState(false)
  const [showMusicPlayer, setShowMusicPlayer] = useState(false)

  useEffect(() => {
    const isDesktop = !window.matchMedia("(max-width: 767px)").matches
    const allowsMotion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isDesktop && allowsMotion) setShowLenis(true)

    const openTetris = () => setShowTetris(true)
    const openMusic = () => setShowMusicPlayer(true)
    window.addEventListener("portfolio:open-tetris", openTetris)
    window.addEventListener("portfolio:open-music", openMusic)
    return () => {
      window.removeEventListener("portfolio:open-tetris", openTetris)
      window.removeEventListener("portfolio:open-music", openMusic)
    }
  }, [])

  return (
    <>
      {showTetris ? <Tetris autoOpen /> : null}
      {showLenis ? <LenisProvider /> : null}
      {showMusicPlayer ? <MusicPlayer /> : null}
    </>
  )
}
