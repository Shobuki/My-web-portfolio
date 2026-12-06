"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, ExternalLink, FileText, Github, LockKeyhole, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Navigation, Pagination } from "swiper/modules"
import Zoom from "react-medium-image-zoom"
import "react-medium-image-zoom/dist/styles.css"
import { useLanguage } from "@/lib/language"

gsap.registerPlugin(ScrollTrigger)

type Category = "All" | "Company Project" | "Web Apps" | "Automation & Bots" | "AI / ML" | "Data & Scraping" | "Mobile Apps" | "Fun / Misc"
type BilingualCopy = { en: string; id: string }
type CaseStudyStep = {
  key: "context" | "role" | "solution" | "impact"
  label: BilingualCopy
  title: BilingualCopy
  body: BilingualCopy
  imageIndex: number
  details?: BilingualCopy[]
  note?: BilingualCopy
}
type Project = {
  id: number
  title: string
  description: string
  images?: string[]
  image?: string
  tech: string[]
  category: Exclude<Category, "All">
  demo?: string
  github?: string
  caseStudy?: boolean
  caseStudySteps?: CaseStudyStep[]
}

function localizedCopy(copy: BilingualCopy, language: "en" | "id") {
  return copy[language]
}

const CATEGORIES: Category[] = ["All", "Company Project", "Web Apps", "Automation & Bots", "AI / ML", "Data & Scraping", "Mobile Apps", "Fun / Misc"]

const projects: Project[] = [
  {
    id: 1,
    title: "Asianet Workforce Management System",
    demo: "https://swfm.asianet.co.id/",
    caseStudy: true,
    caseStudySteps: [
      {
        key: "context",
        label: { en: "Context", id: "Konteks" },
        title: { en: "Daily reports needed manual compilation", id: "Laporan harian masih direkap manual" },
        body: {
          en: "The previous subscription app did not meet Asianet's reporting needs.",
          id: "Aplikasi subscription lama belum memenuhi kebutuhan pelaporan Asianet.",
        },
        imageIndex: 0,
        details: [
          { en: "Users: field teams, area leads, and vendors", id: "Pengguna: tim lapangan, leader area, dan vendor" },
          { en: "Technician reports were not linked to work orders", id: "Laporan teknisi belum terhubung ke work order" },
          { en: "Daily technician reports were written manually", id: "Laporan harian teknisi masih ditulis manual" },
          { en: "Work data had to be exported to Excel for reporting", id: "Data pekerjaan perlu diekspor ke Excel untuk pelaporan" },
        ],
      },
      {
        key: "role",
        label: { en: "My role", id: "Peran saya" },
        title: { en: "I built the WFM backend", id: "Saya mengerjakan backend WFM" },
        body: {
          en: "I built the backend features across the WFM project.",
          id: "Saya mengerjakan seluruh fitur backend di proyek WFM.",
        },
        imageIndex: 3,
        details: [
          { en: "Work-order updates, status, and history", id: "Pembaruan work order, status, dan riwayat" },
          { en: "Approvals and dynamic forms", id: "Persetujuan dan form dinamis" },
          { en: "Team scheduling and slot assignment", id: "Penjadwalan dan penugasan slot tim" },
          { en: "External API integrations", id: "Integrasi API eksternal" },
          { en: "Excel/PDF exports and analytics", id: "Ekspor Excel/PDF dan analitik" },
          { en: "File uploads", id: "Unggah berkas" },
        ],
      },
      {
        key: "solution",
        label: { en: "Solution", id: "Solusi" },
        title: { en: "Work orders from intake to reporting", id: "Alur work order hingga pelaporan" },
        body: {
          en: "Work orders enter through forms or APIs, then move through status updates, approvals, and team schedules.",
          id: "Work order masuk lewat form atau API, lalu diteruskan ke pembaruan status, persetujuan, dan jadwal tim.",
        },
        imageIndex: 5,
        details: [
          { en: "Forms, API intake, and file uploads", id: "Form, input API, dan unggah berkas" },
          { en: "Status changes and approval flows", id: "Pembaruan status dan alur persetujuan" },
          { en: "Team schedules and slot assignments", id: "Jadwal tim dan penugasan slot" },
          { en: "Excel exports and daily/monthly analytics", id: "Ekspor Excel dan analitik harian/bulanan" },
          { en: "External API: create, cancel, reschedule, check", id: "API eksternal: buat, batalkan, jadwalkan ulang, cek" },
        ],
      },
      {
        key: "impact",
        label: { en: "Impact", id: "Dampak" },
        title: { en: "The WFM platform runs on Asianet infrastructure", id: "Platform WFM berjalan di infrastruktur Asianet" },
        body: { en: "", id: "" },
        imageIndex: 1,
        details: [
          { en: "The previous subscription app is no longer used", id: "Aplikasi subscription lama sudah tidak dipakai" },
          { en: "Reports now use work-order data", id: "Laporan kini memakai data work order" },
          { en: "New features can be added in-house", id: "Fitur baru bisa ditambahkan secara internal" },
        ],
      },
    ],
    description: "An internal workforce platform for work orders, teams, sites, services, uploads, analytics, exports, and connected microservices.",
    images: ["/images/portfolio/asianet/asianet.png", "/images/portfolio/asianet/asianet2.png", "/images/portfolio/asianet/asianet3.png", "/images/portfolio/asianet/asianet4.jpeg", "/images/portfolio/asianet/asianet5.jpeg", "/images/portfolio/asianet/asianet6.jpeg", "/images/portfolio/asianet/asianet7.jpeg"],
    tech: ["Golang", "MySQL", "Redis", "Next.js", "Flutter", "Docker", "AWS"],
    category: "Company Project",
  },
  {
    id: 12,
    title: "GRADE+ ISP Platform",
    demo: "https://www.gradeplus.id/",
    caseStudy: true,
    caseStudySteps: [
      {
        key: "context",
        label: { en: "Context", id: "Konteks" },
        title: { en: "A new fiber ISP needed a clear customer journey", id: "ISP fiber baru perlu alur pelanggan yang jelas" },
        body: {
          en: "GRADE+ is a new fiber ISP in Jambi. Prospective subscribers need to compare plans, check coverage, and find service information.",
          id: "GRADE+ adalah ISP fiber baru di Jambi. Calon pelanggan perlu melihat pilihan paket, mengecek jangkauan, dan menemukan informasi layanan.",
        },
        imageIndex: 0,
        details: [
          { en: "Starter, Plus, and Pro internet plans", id: "Paket internet Starter, Plus, dan Pro" },
          { en: "Address-based coverage checker", id: "Pengecekan jangkauan dengan alamat" },
          { en: "Installation, support, and contact information", id: "Informasi instalasi, dukungan, dan kontak" },
        ],
      },
      {
        key: "role",
        label: { en: "My role", id: "Peran saya" },
        title: { en: "Backend services and API gateway", id: "Layanan backend dan API gateway" },
        body: {
          en: "I developed the Go backend services and API gateway for ISP operations, covering CRM, orders, billing, payment, service, and collection.",
          id: "Saya mengembangkan layanan backend Go dan API gateway untuk operasional ISP, mencakup CRM, order, billing, payment, service, dan collection.",
        },
        imageIndex: 0,
        details: [
          { en: "CRM, order, billing, payment, service, and collection", id: "CRM, order, billing, payment, service, dan collection" },
          { en: "APISIX gateway with REST-to-gRPC routing", id: "Gateway APISIX dengan alur REST ke gRPC" },
          { en: "Keycloak OIDC for authentication", id: "Keycloak OIDC untuk autentikasi" },
        ],
      },
      {
        key: "solution",
        label: { en: "Solution", id: "Solusi" },
        title: { en: "A customer website backed by modular services", id: "Website pelanggan dengan backend modular" },
        body: {
          en: "The website presents plans and coverage checks, then directs prospective customers to sign up. Go services support separate ISP business domains behind the API gateway.",
          id: "Website menampilkan paket dan cek jangkauan, lalu mengarahkan calon pelanggan untuk mendaftar. Layanan Go mendukung domain operasional ISP melalui API gateway.",
        },
        imageIndex: 1,
        details: [
          { en: "Next.js website with a Payload CMS", id: "Website Next.js dengan Payload CMS" },
          { en: "Package pages and an address-based coverage flow", id: "Halaman paket dan alur cek jangkauan berdasarkan alamat" },
          { en: "Go microservices using MariaDB, Redis, and Kafka", id: "Microservice Go dengan MariaDB, Redis, dan Kafka" },
        ],
      },
      {
        key: "impact",
        label: { en: "Impact", id: "Dampak" },
        title: { en: "Service information is available online", id: "Informasi layanan tersedia secara online" },
        body: {
          en: "The live GRADE+ website gives prospective customers access to plan details, coverage checking, support, and subscription entry points.",
          id: "Situs GRADE+ yang aktif memberi calon pelanggan akses ke informasi paket, cek jangkauan, dukungan, dan jalur pendaftaran.",
        },
        imageIndex: 2,
        details: [
          { en: "Live at gradeplus.id", id: "Aktif di gradeplus.id" },
          { en: "Starter, Plus, and Pro plan information", id: "Informasi paket Starter, Plus, dan Pro" },
          { en: "Coverage checking and customer sign-up links", id: "Cek jangkauan dan tautan pendaftaran pelanggan" },
        ],
      },
    ],
    description: "A digital platform for a new fiber ISP in Jambi: a customer website for plans and coverage checks, backed by modular services for CRM, orders, billing, payments, and service operations.",
    images: ["/images/portfolio/gradeplus/gradeplus-homepage.webp", "/images/portfolio/gradeplus/gradeplus-packages.webp", "/images/portfolio/gradeplus/gradeplus-coverage.webp"],
    tech: ["Golang", "Next.js", "TypeScript", "Payload CMS", "APISIX", "gRPC", "MariaDB", "Redis", "Kafka"],
    category: "Company Project",
  },
  { id: 2, title: "Sunflex Store User Website", description: "Business-facing storefront for Sunway Trek Masindo.", images: ["/images/portfolio/sunflexuser.png", "/images/portfolio/sunflexuser2.png"], tech: ["React", "Next.js", "Tailwind"], category: "Web Apps" },
  { id: 3, title: "Sunflex Store Admin Dashboard", description: "Admin dashboard for transaction approval and automated email workflows.", image: "/images/portfolio/sunflexadmin.png", tech: ["Express.js", "PostgreSQL", "Prisma"], category: "Web Apps" },
  { id: 4, title: "Travel Landing Page", demo: "https://travelikaa.vercel.app/", description: "Responsive travel landing page.", image: "/images/portfolio/web/travelika.png", tech: ["AngularJS", "IndexedDB"], category: "Web Apps" },
  { id: 5, title: "Profile Landing Page", demo: "https://shobuki.vercel.app/", description: "Personal profile landing page.", image: "/images/portfolio/web/landingpage.png", tech: ["Next.js"], category: "Web Apps" },
  { id: 6, title: "WhatsApp Bot Automation", description: "WhatsApp automation with mini-games and AI experiments. In development.", images: ["/images/portfolio/whatsapp/whatsapp.jpeg", "/images/portfolio/whatsapp/whatsapp2.jpeg", "/images/portfolio/whatsapp/whatsapp3.jpeg", "/images/portfolio/whatsapp/whatsapp4.jpeg"], tech: ["Node.js", "JavaScript"], category: "Automation & Bots" },
  { id: 7, title: "Healthy Website Calculator", description: "Healthy food and recipe calculator experiment using KNN and local Mistral models.", images: ["/images/portfolio/food/1.png", "/images/portfolio/food/2.png", "/images/portfolio/food/3.png", "/images/portfolio/food/4.png"], tech: ["Python", "Streamlit", "Uvicorn"], category: "AI / ML" },
  { id: 8, title: "Instagram & Twitter Data Scraper", description: "Public-data scraping workflow built with Node.js and Puppeteer.", images: ["/images/portfolio/datascraping/data1.png", "/images/portfolio/datascraping/data2.png"], tech: ["Node.js"], category: "Data & Scraping" },
  { id: 9, title: "My Petz App", description: "Android app for pet lovers.", image: "/images/portfolio/mypetz.jpeg", tech: ["Kotlin", "Google API Firebase"], category: "Mobile Apps" },
  { id: 10, title: "Canggihku App", description: "Simple POS Android application.", image: "/images/portfolio/canggihku.jpeg", tech: ["Kotlin", "Google API Firebase"], category: "Mobile Apps" },
  { id: 11, title: "Meme Playground", description: "Small interactive website for memes.", image: "/images/portfolio/meme.png", tech: ["React.js", "Next.js"], category: "Fun / Misc" },
]

function localizedDescription(project: Project, language: "en" | "id") {
  if (language === "en") return project.description
  const idDescriptions: Record<number, string> = {
    1: "Platform internal untuk work order, tim, lokasi, layanan, unggahan, analitik, ekspor, dan microservice terintegrasi.",
    2: "Situs toko yang dirancang untuk kebutuhan bisnis Sunway Trek Masindo.",
    3: "Dashboard admin untuk persetujuan transaksi dan alur email otomatis.",
    4: "Landing page perjalanan yang responsif.",
    5: "Landing page profil pribadi.",
    6: "Otomasi WhatsApp dengan mini game dan eksperimen AI. Masih dalam pengembangan.",
    7: "Eksperimen kalkulator makanan sehat dan resep menggunakan KNN serta model Mistral lokal.",
    8: "Alur scraping data publik yang dibangun dengan Node.js dan Puppeteer.",
    9: "Aplikasi Android untuk pencinta hewan peliharaan.",
    10: "Aplikasi POS Android sederhana.",
    11: "Situs interaktif sederhana untuk meme.",
    12: "Platform digital untuk ISP fiber baru di Jambi: website pelanggan untuk melihat paket dan cek jangkauan, didukung layanan modular untuk CRM, order, tagihan, pembayaran, dan operasional layanan.",
  }
  return idDescriptions[project.id] ?? project.description
}

function ProjectMedia({ project, isMobile, onPreview }: { project: Project; isMobile: boolean; onPreview: (src: string) => void }) {
  const { t } = useLanguage()
  const images = project.images ?? (project.image ? [project.image] : [])
  const content = images.length > 1 ? (
    <Swiper className="h-full w-full" spaceBetween={8} slidesPerView={1} modules={isMobile ? [Navigation, Pagination] : [Navigation]} pagination={isMobile ? { clickable: true } : false} navigation>
      {images.map((src, index) => (
        <SwiperSlide key={src} className="!h-full">
          <button type="button" onClick={() => onPreview(src)} className="flex h-full w-full items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red" aria-label={`Preview ${project.title} image ${index + 1}`}>
            <Image src={src} alt={`${project.title} preview ${index + 1}`} width={1200} height={800} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" className="h-full w-full object-contain" />
          </button>
        </SwiperSlide>
      ))}
    </Swiper>
  ) : images[0] ? (
    <button type="button" onClick={() => onPreview(images[0])} className="flex h-full w-full items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red" aria-label={`Preview ${project.title}`}>
      <Image src={images[0]} alt={project.title} width={1200} height={800} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" className="h-full w-full object-contain" />
    </button>
  ) : null

  return (
    <div className="relative aspect-[16/9] overflow-hidden border-b border-outline-variant bg-black/70">
      {isMobile ? content : <Zoom>{content}</Zoom>}
      <div className="pointer-events-none absolute left-3 top-3 flex gap-2">
        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${project.demo ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-200" : "border-outline-variant bg-primary-black/80 text-text-secondary"}`}>
          {project.demo ? t('live') : t('private')}
        </span>
        {project.caseStudy && <span className="rounded-full border border-primary-red/35 bg-primary-red/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">{t('caseStudy')}</span>}
      </div>
    </div>
  )
}

export default function Projects() {
  const { language, t } = useLanguage()
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeCat, setActiveCat] = useState<Category>("All")
  const [isMobile, setIsMobile] = useState(false)
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0)
  const [activeCaseStudyStepIndex, setActiveCaseStudyStepIndex] = useState(0)
  const filtered = useMemo(() => activeCat === "All" ? projects : projects.filter((project) => project.category === activeCat), [activeCat])

  useEffect(() => {
    setActiveScreenshotIndex(0)
    setActiveCaseStudyStepIndex(0)
  }, [selectedProject?.id])

  const activeCaseStudyStep = selectedProject?.caseStudySteps?.[activeCaseStudyStepIndex]

  useEffect(() => {
    const update = () => setIsMobile(window.matchMedia("(max-width: 767px)").matches)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxSrc(null)
        setSelectedProject(null)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches
    const context = gsap.context(() => {
      if (mobile) {
        gsap.set(".project-card", { opacity: 1, y: 0, scale: 1 })
        return
      }
      gsap.fromTo(titleRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: titleRef.current, start: "top 80%" } })
      gsap.fromTo(".project-card", { opacity: 0, y: 100, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, scrollTrigger: { trigger: containerRef.current, start: "top 80%" } })
    }, sectionRef)
    return () => context.revert()
  }, [])

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      gsap.set(".project-card", { opacity: 1, y: 0, scale: 1 })
      return
    }
    gsap.fromTo(".project-card", { opacity: 0, y: 24, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.08, ease: "power2.out" })
  }, [activeCat])

  return (
    <section id="projects" ref={sectionRef} className="relative py-8 px-6">
      <div className="pointer-events-none absolute -left-32 -top-32 z-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-primary-red to-[#4c0000] opacity-20 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-screen-2xl">
        <h2 ref={titleRef} className="mb-10 text-center text-4xl font-serif font-medium text-text-primary md:mb-16 md:text-5xl">{t('projectsTitle')}</h2>
        <div className="mb-8 flex flex-wrap justify-center gap-2" aria-label="Project categories">
          {CATEGORIES.map((category) => {
            const active = activeCat === category
            const categoryLabel = category === "All" ? t('all') : category === "Company Project" ? t('companyProject') : category === "Web Apps" ? t('webApps') : category === "Automation & Bots" ? t('automation') : category === "AI / ML" ? t('ai') : category === "Data & Scraping" ? t('data') : category === "Mobile Apps" ? t('mobile') : t('fun')
            return <button key={category} type="button" onClick={() => setActiveCat(category)} aria-pressed={active} className={`rounded-full border px-4 py-1.5 text-sm transition motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red active:scale-[0.98] ${active ? "border-primary-red bg-primary-red/15 text-primary shadow shadow-primary-red/20" : "border-outline-variant bg-surface-card/50 text-text-secondary hover:border-primary hover:bg-surface-high"}`}>{categoryLabel}</button>
          })}
        </div>
        <div ref={containerRef} className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article key={project.id} className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface-high/70 shadow-lg shadow-primary-black/30 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-primary-red/20 motion-reduce:transform-none motion-reduce:transition-none">
              <ProjectMedia project={project} isMobile={isMobile} onPreview={setLightboxSrc} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug text-text-primary transition-colors group-hover:text-primary sm:text-xl">{project.title}</h3>
                  <span className="shrink-0 rounded-full border border-outline-variant bg-surface-card px-2 py-1 text-[10px] text-text-secondary">{project.category === "Company Project" ? t('companyProject') : project.category === "Web Apps" ? t('webApps') : project.category === "Automation & Bots" ? t('automation') : project.category === "AI / ML" ? t('ai') : project.category === "Data & Scraping" ? t('data') : project.category === "Mobile Apps" ? t('mobile') : t('fun')}</span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-secondary">{localizedDescription(project, language)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => <span key={tech} className="rounded-full bg-surface-card px-2.5 py-1 text-xs text-text-secondary">{tech}</span>)}
                </div>
                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-outline-variant pt-4">
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary-red px-3 py-2 text-xs font-semibold leading-none text-white transition hover:bg-[#b91c1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"><ExternalLink className="h-4 w-4 shrink-0" />Demo</a>}
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-outline-variant px-3 py-2 text-xs font-semibold leading-none text-text-primary transition hover:border-primary hover:bg-surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red active:scale-[0.98]"><Github className="h-4 w-4 shrink-0" />GitHub</a>}
                  <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-outline-variant px-3 py-2 text-xs font-semibold leading-none text-text-primary transition hover:border-primary hover:bg-surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red active:scale-[0.98]"><FileText className="h-4 w-4 shrink-0" />{t('detail')}</button>
                  {!project.demo && <span className="ml-auto inline-flex min-h-12 items-center gap-1 text-xs text-text-secondary"><LockKeyhole className="h-3.5 w-3.5" />{language === 'id' ? 'Proyek privat' : 'Private work'}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxSrc && <div className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-3 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t('imagePreview')} onClick={() => setLightboxSrc(null)}>
        <div className="flex justify-end"><button type="button" onClick={() => setLightboxSrc(null)} className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red">{t('close')}</button></div>
        <div className="relative flex flex-1 items-center justify-center"><Image src={lightboxSrc} alt="Project preview" width={1600} height={1200} sizes="100vw" className="max-h-full max-w-full object-contain" priority /></div>
      </div>}

      {selectedProject && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" onClick={() => setSelectedProject(null)}>
        <article className={`w-full overscroll-contain rounded-2xl border border-outline-variant bg-surface-high shadow-[0_32px_100px_rgba(0,0,0,0.48)] ${selectedProject.caseStudy ? "flex h-[min(90dvh,680px)] max-w-6xl flex-col overflow-y-auto p-4 sm:p-6 lg:p-7" : "max-h-[90vh] max-w-2xl overflow-y-auto p-4 sm:p-6"}`} onClick={(event) => event.stopPropagation()}>
          <div className={`flex shrink-0 items-start justify-between gap-4 ${selectedProject.caseStudy ? "border-b border-outline-variant/70 pb-4" : ""}`}><div className="min-w-0">{!selectedProject.caseStudy && <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary-red">{t('projectDetail')}</p>}<h3 id="project-detail-title" className={`text-2xl font-semibold leading-tight text-text-primary sm:text-[1.75rem] ${selectedProject.caseStudy ? "tracking-[-0.02em]" : "mt-2"}`}>{selectedProject.title}</h3></div><button type="button" aria-label={t('close')} onClick={() => setSelectedProject(null)} className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-outline-variant px-3 text-sm text-text-secondary transition hover:border-primary hover:bg-primary-red/10 hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red"><X className="h-4 w-4" aria-hidden="true" /><span className="hidden sm:inline">{t('close')}</span></button></div>
          {selectedProject.caseStudySteps && activeCaseStudyStep ? (
            <div className="mt-2 flex min-h-0 flex-1 flex-col">
              <div className="grid shrink-0 grid-cols-2 gap-x-4 sm:grid-cols-4 sm:gap-x-6" role="group" aria-label={t('caseStudy')}>
                {selectedProject.caseStudySteps.map((step, index) => <button key={step.key} type="button" onClick={() => { setActiveCaseStudyStepIndex(index); setActiveScreenshotIndex(step.imageIndex) }} aria-pressed={activeCaseStudyStepIndex === index} aria-current={activeCaseStudyStepIndex === index ? "step" : undefined} className={`flex min-h-12 min-w-0 items-center justify-start gap-2 border-b-2 px-1 py-2 text-left text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red motion-reduce:transition-none sm:text-sm ${activeCaseStudyStepIndex === index ? "border-primary-red text-text-primary" : "border-transparent text-text-secondary hover:border-outline-variant hover:text-text-primary"}`}><span className={`grid h-6 w-7 shrink-0 place-items-center rounded-md text-[10px] font-bold tabular-nums transition-colors ${activeCaseStudyStepIndex === index ? "bg-primary-red text-white" : "bg-surface-card text-text-secondary"}`}>0{index + 1}</span><span className="truncate">{localizedCopy(step.label, language)}</span></button>)}
              </div>
              <div className="mt-3 grid min-h-0 flex-1 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]">
                <section className="flex min-w-0 flex-col justify-start px-1 py-2 sm:px-2" aria-live="polite">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div key={activeCaseStudyStep.key} initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}>
                      <h4 className="text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.025em] text-text-primary">{localizedCopy(activeCaseStudyStep.title, language)}</h4>
                      {activeCaseStudyStep.body && <p className="mt-4 text-base leading-7 text-text-secondary">{localizedCopy(activeCaseStudyStep.body, language)}</p>}
                      {activeCaseStudyStep.details && <ul className="mt-4 divide-y divide-outline-variant/70 border-y border-outline-variant/70 py-1 text-[15px] leading-6 text-text-secondary">{activeCaseStudyStep.details.map((detail) => <li key={detail.en} className="flex gap-3 py-3"><span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary-red" aria-hidden="true" /><span>{localizedCopy(detail, language)}</span></li>)}</ul>}
                      {activeCaseStudyStep.note && <p className="mt-3 border-t border-outline-variant pt-3 text-[13px] leading-5 text-text-secondary">{localizedCopy(activeCaseStudyStep.note, language)}</p>}
                    </motion.div>
                  </AnimatePresence>
                </section>
                {selectedProject.images && selectedProject.images.length > 1 && <div className="flex min-h-[15rem] min-w-0 flex-col" role="group" aria-roledescription="carousel" aria-label={t('projectScreenshots')}>
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl border border-outline-variant bg-[#130f10]">
                    <AnimatePresence initial={false} mode="sync">
                      <motion.div key={selectedProject.images[activeScreenshotIndex]} className="absolute inset-0" initial={prefersReducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}>
                        <Image src={selectedProject.images[activeScreenshotIndex]} alt={`${selectedProject.title} — ${t('screenshot')} ${activeScreenshotIndex + 1}`} fill sizes="(max-width: 768px) 100vw, 896px" className="object-contain p-1 drop-shadow-[0_16px_28px_rgba(0,0,0,0.45)] sm:p-2" />
                      </motion.div>
                    </AnimatePresence>
                    <button type="button" onClick={() => setActiveScreenshotIndex((index) => (index - 1 + selectedProject.images!.length) % selectedProject.images!.length)} aria-label={t('previousScreenshot')} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-primary-black/80 text-white transition hover:border-white/50 hover:bg-primary-black focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red motion-reduce:transition-none"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
                    <button type="button" onClick={() => setActiveScreenshotIndex((index) => (index + 1) % selectedProject.images!.length)} aria-label={t('nextScreenshot')} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-primary-black/80 text-white transition hover:border-white/50 hover:bg-primary-black focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red motion-reduce:transition-none"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
                  </div>
                  <div className="mt-2 flex min-w-0 items-center gap-2.5">
                    <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1" role="group" aria-label={t('chooseScreenshot')}>
                      {selectedProject.images.map((src, index) => <button key={src} type="button" onClick={() => setActiveScreenshotIndex(index)} aria-label={t('goToScreenshot').replace('{index}', String(index + 1))} aria-current={activeScreenshotIndex === index ? "step" : undefined} className={`relative h-10 min-w-[3.25rem] flex-1 overflow-hidden rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red motion-reduce:transition-none ${activeScreenshotIndex === index ? "border-primary-red" : "border-outline-variant opacity-70 hover:border-primary hover:opacity-100"}`}><Image src={src} alt="" fill sizes="88px" className="object-cover" /><span className={`absolute bottom-0.5 right-0.5 rounded px-1 py-0.5 text-[9px] font-semibold tabular-nums text-white ${activeScreenshotIndex === index ? "bg-primary-red" : "bg-black/80"}`}>{String(index + 1).padStart(2, "0")}</span></button>)}
                    </div>
                    <span className="shrink-0 text-xs tabular-nums text-text-secondary" aria-live="polite">{String(activeScreenshotIndex + 1).padStart(2, "0")} / {String(selectedProject.images.length).padStart(2, "0")}</span>
                  </div>
                </div>}
              </div>
              <div className="mt-3 flex shrink-0 flex-col gap-3 border-t border-outline-variant/70 pt-3 sm:flex-row sm:items-center sm:justify-start sm:gap-6">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-text-secondary">{language === "id" ? "Teknologi" : "Technology"}</span>
                  <span className="flex flex-wrap items-baseline gap-x-2 text-xs font-medium text-text-primary sm:text-sm">{selectedProject.tech.map((tech, index) => <span key={tech}>{index > 0 && <span className="mr-2 text-primary-red/80" aria-hidden="true">·</span>}{tech}</span>)}</span>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">{selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary-red px-4 py-2 text-sm font-bold text-white transition hover:bg-[#b91c1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"><ExternalLink className="h-4 w-4" />{t('openDemo')}</a>}{selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-outline-variant px-4 py-2 text-sm font-bold text-text-primary transition hover:border-primary hover:bg-surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red active:scale-[0.98]"><Github className="h-4 w-4" />GitHub</a>}</div>
              </div>
            </div>
          ) : <>
            {(selectedProject.images?.[0] ?? selectedProject.image) && <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-xl border border-outline-variant bg-black/70"><Image src={selectedProject.images?.[0] ?? selectedProject.image!} alt={selectedProject.title} fill sizes="(max-width: 768px) 100vw, 672px" className="object-contain" /></div>}
            <p className="mt-5 leading-relaxed text-text-secondary">{localizedDescription(selectedProject, language)}</p>
            <div className="mt-5 flex flex-wrap gap-2">{selectedProject.tech.map((tech) => <span key={tech} className="rounded-full bg-surface-card px-3 py-1.5 text-sm text-text-secondary">{tech}</span>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">{selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-primary-red px-4 py-2 text-sm font-bold text-white transition hover:bg-[#b91c1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"><ExternalLink className="h-4 w-4" />{t('openDemo')}</a>}{selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant px-4 py-2 text-sm font-bold text-text-primary transition hover:border-primary hover:bg-surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red active:scale-[0.98]"><Github className="h-4 w-4" />GitHub</a>}</div>
          </>}
        </article>
      </div>}
    </section>
  )
}
