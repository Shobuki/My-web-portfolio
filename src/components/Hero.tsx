'use client'

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, ArrowUpRight, Code } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language"

const ParticleTypingBackground = dynamic(
  () => import("@/components/ParticleTypingBackground"),
  { ssr: false }
)

export default function Hero() {
  const { t } = useLanguage()
  const [showBackground, setShowBackground] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (window.matchMedia("(max-width: 767px)").matches || motionQuery.matches) return

    const onMotionChange = () => setShowBackground(!motionQuery.matches)
    motionQuery.addEventListener("change", onMotionChange)

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(() => setShowBackground(true), { timeout: 1200 })
      return () => {
        motionQuery.removeEventListener("change", onMotionChange)
        window.cancelIdleCallback(idleId)
      }
    }

    const timeoutId = window.setTimeout(() => setShowBackground(true), 600)
    return () => {
      motionQuery.removeEventListener("change", onMotionChange)
      window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-[92svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-16"
      style={{ background: "linear-gradient(115deg, #100d0e 0%, #181112 62%, #241113 100%)" }}
    >
      {/* Background 3D: dimatikan di layar kecil untuk performa */}
      <div className="absolute inset-0">
        {showBackground ? <ParticleTypingBackground /> : null}
      </div>

      {/* Overlay halus biar teks kontras */}
      <div className="pointer-events-none absolute inset-0 bg-primary-black/55" aria-hidden />

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div className="space-y-7 sm:space-y-9">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#ff9389]">
          <span className="h-px w-10 bg-primary-red" /> {t('role')}
        </p>
        <h1
          className="max-w-3xl break-words font-serif text-5xl font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          Alfredo Da Gonza<span className="text-primary-red">.</span>
        </h1>

        <p
          className="
            max-w-[40rem] text-base leading-8 text-text-secondary sm:text-lg
          "
        >
          {t('hero')}
        </p>

        {/* CTA */}
        <div
          className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
        >
          <Button
            className="
              w-full sm:w-auto
              rounded-xl bg-primary-red px-7 py-6 text-base font-semibold text-white shadow-[0_12px_30px_rgba(224,68,62,0.2)] transition duration-200 hover:bg-[#c63834] sm:w-auto
            "
            asChild
          >
            <a href="#projects" className="inline-flex items-center gap-2">{t('work')} <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
          </Button>

          <Button
            className="
              w-full sm:w-auto
              rounded-xl border border-outline-variant bg-white/[0.04] px-7 py-6 text-base font-medium text-white transition duration-200 hover:border-[#b64a49] hover:bg-white/[0.08] sm:w-auto
            "
            asChild
          >
            <a href="#contactus" className="inline-flex items-center justify-center">
              <Code className="mr-2 h-5 w-5" aria-hidden="true" /> {t('contactMe')} <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>

        {/* Social Media */}
        <div className="flex gap-4 pt-2">
          <a
            href="https://www.instagram.com/das_alfredo/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red rounded-full"
            aria-label="Instagram"
          >
            <Image
              src="/iconsmedia/instagram.webp"
              alt="Instagram"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 bg-white border-white p-1 hover:opacity-80 transition"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/alfredo-da-gonza/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red rounded-full"
            aria-label="LinkedIn"
          >
            <Image
              src="/iconsmedia/linkedin.png"
              alt="LinkedIn"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 bg-white border-white p-1 hover:opacity-80 transition"
            />
          </a>

          <a
            href="https://github.com/Shobuki"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red rounded-full"
            aria-label="GitHub"
          >
            <Image
              src="/iconsmedia/github.png"
              alt="GitHub"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 bg-white border-white p-1 hover:opacity-80 transition"
            />
          </a>
        </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[27rem] lg:block">
          <div className="absolute -inset-4 rounded-[2rem] border border-[#a84443]/40" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] border border-white/10 bg-[#241d1e]">
            <Image src="/images/profile-hero.webp" alt="Alfredo Da Gonza" fill priority sizes="(min-width: 1024px) 430px, 0px" className="object-cover object-[center_35%]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100d0e]/95 via-[#100d0e]/35 to-transparent p-7 pt-24">
              <p className="font-serif text-2xl font-semibold text-white">{t('portrait')}</p>
              <p className="mt-2 text-sm text-[#e6cfcd]">{t('portraitTech')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
