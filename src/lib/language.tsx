"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Language = "en" | "id"

const copy = {
  en: {
    about: "About", projects: "Projects", experience: "Experience", contact: "Contact", extras: "Extras", tetris: "Play Tetris", music: "Open music player", talk: "Let’s talk", menuOpen: "Open main menu", menuClose: "Close main menu", language: "Language",
    role: "Backend Developer", hero: "I develop secure backend services and APIs, using AI in my workflow to explore solutions faster. Explore my projects and experience.", work: "Explore selected work", contactMe: "Contact me", portrait: "Backend & API security.", portraitTech: "Golang · Node.js · React",
    aboutTitle: "About me", otherInterests: "Other interests", aboutOne: "My primary focus is backend development, API security, and system integrations. I build Golang and Node.js services and APIs for web and mobile applications.", aboutTwo: "Alongside backend work, I can contribute across the full stack, from building web interfaces to connecting them with backend services. I also use AI throughout my development workflow for tasks such as exploring solutions, building features, documentation, and iteration.",
    skills: "Skills", experienceTitle: "Work experience", experienceSub: "Selected professional experience", projectsTitle: "Featured projects", all: "All", webApps: "Web apps", automation: "Automation & bots", ai: "AI / ML", data: "Data & scraping", mobile: "Mobile apps", fun: "Fun / misc", live: "Live", private: "Private", detail: "Details", openDemo: "Open demo", close: "Close", caseStudy: "Case study", projectDetail: "Project details", imagePreview: "Image preview", projectScreenshots: "Project screenshots", screenshot: "Screenshot", previousScreenshot: "Previous screenshot", nextScreenshot: "Next screenshot", chooseScreenshot: "Choose a screenshot", goToScreenshot: "Show screenshot {index}",
    companyProject: "Company Project",
    clientsSay: "What clients say", contactTitle: "Get in touch", sendMessage: "Send me a message", name: "Your name", email: "Email", message: "Your message", messagePlaceholder: "Tell me about your project…", send: "Send message", sending: "Sending…", directChat: "Or chat directly", whatsappCopy: "Prefer a quick conversation? Reach me on WhatsApp.", responseTime: "Usually replies within minutes.", thankYou: "Thank you!", thankYouCopy: "Thanks for reaching out. I’ll get back to you as soon as I can.",
    codingProfile: "Coding profile", languagesTime: "Languages used and total coding time", viewWaka: "View WakaTime", openSource: "Open source activity", contributions: "GitHub contributions", publicActivity: "Public activity by", publicGraph: "Contribution activity reflects GitHub’s public graph.", openGithub: "Open GitHub",
    quickLinks: "Quick links", services: "Services", webDevelopment: "Web development", uiux: "UI/UX design", frontend: "Frontend development", aiService: "Artificial intelligence", allRights: "All rights reserved.", musicTitle: "My music", playlist: "Playlist", showPlaylist: "Show playlist", hidePlaylist: "Hide playlist", closePlayer: "Close music player", openPlayer: "Open music player", previous: "Previous", play: "Play", pause: "Pause", next: "Next", shuffle: "Shuffle", repeat: "Repeat", score: "Score", lines: "Lines", level: "Level", nextPiece: "Next piece", controls: "Controls", restart: "Restart", resume: "Resume",
  },
  id: {
    about: "Tentang", projects: "Proyek", experience: "Pengalaman", contact: "Kontak", extras: "Hiburan", tetris: "Main Tetris", music: "Buka pemutar musik", talk: "Hubungi saya", menuOpen: "Buka menu utama", menuClose: "Tutup menu utama", language: "Bahasa",
    role: "Backend Developer", hero: "Saya mengembangkan backend dan API yang aman, dengan AI sebagai bagian dari workflow untuk mempercepat eksplorasi solusi. Lihat proyek dan pengalaman saya.", work: "Lihat proyek pilihan", contactMe: "Hubungi saya", portrait: "Backend & keamanan API.", portraitTech: "Golang · Node.js · React",
    aboutTitle: "Tentang saya", otherInterests: "Minat lainnya", aboutOne: "Fokus utama saya adalah pengembangan backend, keamanan API, dan integrasi sistem. Saya membangun layanan dengan Golang dan Node.js, serta API untuk aplikasi web dan mobile.", aboutTwo: "Selain backend, saya juga dapat menangani kebutuhan full-stack, dari membangun antarmuka web hingga menghubungkannya dengan layanan backend. Saya menggunakan AI di berbagai bagian workflow pengembangan, seperti mengeksplorasi solusi, membangun fitur, dokumentasi, dan iterasi.",
    skills: "Keahlian", experienceTitle: "Pengalaman kerja", experienceSub: "Pengalaman profesional pilihan", projectsTitle: "Proyek pilihan", all: "Semua", webApps: "Aplikasi web", automation: "Otomasi & bot", ai: "AI / ML", data: "Data & scraping", mobile: "Aplikasi mobile", fun: "Eksperimen", live: "Aktif", private: "Privat", detail: "Detail", openDemo: "Buka demo", close: "Tutup", caseStudy: "Studi kasus", projectDetail: "Detail proyek", imagePreview: "Pratinjau gambar", projectScreenshots: "Tangkapan layar proyek", screenshot: "Tangkapan layar", previousScreenshot: "Tangkapan layar sebelumnya", nextScreenshot: "Tangkapan layar berikutnya", chooseScreenshot: "Pilih tangkapan layar", goToScreenshot: "Tampilkan tangkapan layar {index}",
    companyProject: "Proyek perusahaan",
    clientsSay: "Kata klien", contactTitle: "Mari terhubung", sendMessage: "Kirim pesan", name: "Nama Anda", email: "Email", message: "Pesan", messagePlaceholder: "Ceritakan tentang proyek Anda…", send: "Kirim pesan", sending: "Mengirim…", directChat: "Atau hubungi langsung", whatsappCopy: "Ingin ngobrol cepat? Hubungi saya lewat WhatsApp.", responseTime: "Biasanya membalas dalam beberapa menit.", thankYou: "Terima kasih!", thankYouCopy: "Terima kasih sudah menghubungi. Saya akan membalas secepatnya.",
    codingProfile: "Profil coding", languagesTime: "Bahasa pemrograman dan total waktu coding", viewWaka: "Lihat WakaTime", openSource: "Aktivitas open source", contributions: "Kontribusi GitHub", publicActivity: "Aktivitas publik oleh", publicGraph: "Grafik kontribusi berdasarkan data publik GitHub.", openGithub: "Buka GitHub",
    quickLinks: "Tautan cepat", services: "Layanan", webDevelopment: "Pengembangan web", uiux: "Desain UI/UX", frontend: "Pengembangan frontend", aiService: "Kecerdasan buatan", allRights: "Hak cipta dilindungi.", musicTitle: "Musik pilihan saya", playlist: "Daftar putar", showPlaylist: "Tampilkan daftar putar", hidePlaylist: "Sembunyikan daftar putar", closePlayer: "Tutup pemutar musik", openPlayer: "Buka pemutar musik", previous: "Sebelumnya", play: "Putar", pause: "Jeda", next: "Berikutnya", shuffle: "Acak", repeat: "Ulangi", score: "Skor", lines: "Baris", level: "Level", nextPiece: "Berikutnya", controls: "Kontrol", restart: "Mulai ulang", resume: "Lanjutkan",
  },
} as const

export type CopyKey = keyof typeof copy.en

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; t: (key: CopyKey) => string } | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [languageReady, setLanguageReady] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-language")
    if (stored === "en" || stored === "id") setLanguageState(stored)
    setLanguageReady(true)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    if (languageReady) window.localStorage.setItem("portfolio-language", language)
  }, [language, languageReady])

  const value = useMemo(() => ({
    language,
    setLanguage: (next: Language) => {
      window.localStorage.setItem("portfolio-language", next)
      document.documentElement.lang = next
      setLanguageState(next)
    },
    t: (key: CopyKey) => copy[language][key],
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider")
  return context
}
