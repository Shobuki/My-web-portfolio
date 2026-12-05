'use client'

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), { ssr: false })
const Tetris = dynamic(() => import("@/components/tetris"), { ssr: false })
const LenisProvider = dynamic(() => import("@/components/LenisProvider"), { ssr: false })

export default function ClientEnhancements() {
  const [showCoreEnhancements, setShowCoreEnhancements] = useState(false)
  const [showMusicPlayer, setShowMusicPlayer] = useState(false)

  useEffect(() => {
    setShowCoreEnhancements(true)
    const openMusic = () => setShowMusicPlayer(true)
    window.addEventListener("portfolio:open-music", openMusic)
    return () => window.removeEventListener("portfolio:open-music", openMusic)
  }, [])

  return (
    <>
      {showCoreEnhancements ? <Tetris /> : null}
      {showCoreEnhancements ? <LenisProvider /> : null}
      {showMusicPlayer ? <MusicPlayer /> : null}
    </>
  )
}
