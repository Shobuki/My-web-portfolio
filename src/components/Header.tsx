'use client'
import { useState } from 'react'
import { useLanguage } from '@/lib/language'

declare global { interface Window { openTetris?: () => void } }

function openTetris() {
  if (window.openTetris) window.openTetris()
  else window.dispatchEvent(new Event('portfolio:open-tetris'))
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [extrasOpen, setExtrasOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const closeMenu = () => setOpen(false)

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#100d0e]/95 text-text-primary backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 py-4 sm:px-8 lg:px-16">
        <div className="relative flex min-h-10 items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-normal font-serif text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
              Alfredo<span className="text-primary-red">.</span>
            </h1>
          </div>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="ml-auto mr-[16.5rem] hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.1em] xl:flex">
            <a
              href="#about"
              onClick={closeMenu}
              className="rounded py-2 text-text-secondary transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-red"
            >
              {t('about')}
            </a>
            <a
              href="#projects"
              onClick={closeMenu}
              className="rounded py-2 text-text-secondary transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-red"
            >
              {t('projects')}
            </a>
            <a
              href="#contactus"
              onClick={closeMenu}
              className="rounded py-2 text-text-secondary transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-red"
            >
              {t('contact')}
            </a>
            <a href="#experience" className="rounded py-2 text-text-secondary transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-red">{t('experience')}</a>
            <div className="relative">
              <button type="button" onClick={() => setExtrasOpen(value => !value)} aria-expanded={extrasOpen} aria-haspopup="menu" className="rounded py-2 text-text-secondary transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-primary-red">{t('extras')}</button>
              {extrasOpen && <div role="menu" className="absolute right-0 top-full mt-3 w-52 rounded-xl border border-outline-variant bg-[#1b1718] p-2 shadow-xl">
                <button role="menuitem" type="button" onClick={() => { setExtrasOpen(false); openTetris() }} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-text-secondary hover:bg-white/5 hover:text-white">{t('tetris')}</button>
                <button role="menuitem" type="button" onClick={() => { setExtrasOpen(false); window.dispatchEvent(new Event('portfolio:open-music')) }} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-text-secondary hover:bg-white/5 hover:text-white">{t('music')}</button>
              </div>}
            </div>
          </nav>

          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 items-center gap-4 xl:flex">
            <a href="#contactus" className="flex h-10 w-36 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-primary-red px-3 text-center text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#c63834] focus-visible:ring-2 focus-visible:ring-white">{t('talk')}</a>
            <div className="relative h-9 w-20 shrink-0 rounded-lg border border-outline-variant" role="group" aria-label={t('language')}>
              {(['en', 'id'] as const).map((code, index) => <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)} className={`absolute top-1 h-7 w-[calc(50%-0.25rem)] rounded-md text-[11px] font-bold uppercase transition ${index === 0 ? 'left-1' : 'right-1'} ${language === code ? 'bg-primary-red text-white' : 'text-text-secondary hover:text-white'}`}>{code}</button>)}
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center rounded-md p-2 text-text-secondary hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <span className="sr-only">{open ? t('menuClose') : t('menuOpen')}</span>
            {/* Icon: hamburger / close */}
            {open ? (
              // X icon
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`
          xl:hidden overflow-hidden border-t border-outline-variant
          transition-all duration-200 origin-top
          ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
        style={{ backgroundColor: 'var(--primary-black)' }}
        aria-hidden={!open}
      >
        <nav className="px-4 sm:px-6 py-3 flex flex-col gap-2 text-sm uppercase tracking-widest">
          <a
            href="#about"
            onClick={closeMenu}
            className="block rounded px-3 py-2 text-text-secondary hover:text-primary-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"
          >
            {t('about')}
          </a>
          <a
            href="#projects"
            onClick={closeMenu}
            className="block rounded px-3 py-2 text-text-secondary hover:text-primary-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"
          >
            {t('projects')}
          </a>
          <a
            href="#contactus"
            onClick={closeMenu}
            className="block rounded px-3 py-2 text-text-secondary hover:text-primary-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"
          >
            {t('contact')}
          </a>
          <a href="#experience" onClick={closeMenu} className="block rounded px-3 py-2 text-text-secondary hover:text-primary-red hover:bg-white/5">{t('experience')}</a>
          <button
            type="button"
            onClick={() => setExtrasOpen(value => !value)}
            aria-expanded={extrasOpen}
            className="text-left rounded px-3 py-2 text-text-secondary hover:text-primary-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"
          >
            {t('extras')}
          </button>
          {extrasOpen && <div className="ml-3 flex flex-col border-l border-outline-variant pl-3">
            <button type="button" onClick={() => { closeMenu(); setExtrasOpen(false); openTetris() }} className="rounded px-3 py-2 text-left text-sm text-text-secondary hover:text-white">{t('tetris')}</button>
            <button type="button" onClick={() => { closeMenu(); setExtrasOpen(false); window.dispatchEvent(new Event('portfolio:open-music')) }} className="rounded px-3 py-2 text-left text-sm text-text-secondary hover:text-white">{t('music')}</button>
          </div>}
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="mr-auto text-xs uppercase tracking-wider text-text-secondary">{t('language')}</span>
            {(['en', 'id'] as const).map(code => <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)} className={`min-h-10 min-w-12 rounded-lg border text-xs font-bold uppercase ${language === code ? 'border-primary-red bg-primary-red text-white' : 'border-outline-variant text-text-secondary'}`}>{code}</button>)}
          </div>
          <a href="#contactus" onClick={closeMenu} className="mx-3 mt-2 rounded-lg bg-primary-red px-4 py-3 text-center text-white">{t('talk')}</a>
        </nav>
      </div>
    </header>
  )
}
