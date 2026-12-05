// D:\kodingan\My-web-portfolio\src\components\experience.tsx
'use client'

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SiGo, SiMysql, SiDocker, SiAmazonwebservices, SiGit } from "react-icons/si";
import { useLanguage } from "@/lib/language";

// ---------- Types
interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  logo?: string;
  description: string;
  highlights: string[];
  techStack: { icon: React.ComponentType<{ className?: string }>; name: string; color: string }[];
}

// ---------- Data
const experiences: ExperienceItem[] = [
  {
    company: "Neural Technology",
    role: "Backend Developer",
    period: "Present",
    logo: "/images/companies/neural-technologies.webp",
    description:
      "Working as a Backend Developer at Neural Technology, contributing to backend development.",
    highlights: [
      "Currently working as a professional developer at Neural Technology.",
    ],
    techStack: [],
  },
  {
    company: "PT. Asianet Media Teknologi",
    role: "Backend Developer",
    logo: "/images/companies/unifiber-by-asianet.svg",
    period: "September 2025 – December 2025",
    description:
      "Developed and maintained backend services for enterprise work order management systems, focusing on API development, cloud infrastructure, and microservice architecture.",
    highlights: [
      "Managed the Work Order lifecycle program, including status transitions, technician validation, rescheduling, rebooking, and cancellations.",
      "Developed and maintained secure APIs for mobile and web platforms using Golang and MySQL.",
      "Designed AWS infrastructure for high availability, including Load Balancer architecture and Disaster Recovery strategy.",
      "Built microservice integrations and automated workflows improving process reliability.",
      "Deployed services in Docker and collaborated using Git-based workflows (branching, rebasing, CI).",
    ],
    techStack: [
      { icon: SiGo, name: "Golang", color: "text-primary" },
      { icon: SiMysql, name: "MySQL", color: "text-primary" },
      { icon: SiDocker, name: "Docker", color: "text-primary" },
      { icon: SiAmazonwebservices, name: "AWS", color: "text-primary-red" },
      { icon: SiGit, name: "Git", color: "text-primary-red" },
    ],
  },
];

// ---------- Animations
const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.25, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

// ---------- Component
const ExperienceCard: React.FC<{ item: ExperienceItem }> = ({ item }) => {
  const { language } = useLanguage()
  const currentRole = item.company === "Neural Technology"
  const description = language === "id"
    ? currentRole
      ? "Bekerja sebagai Backend Developer di Neural Technology, berkontribusi dalam pengembangan backend."
      : "Mengembangkan dan memelihara layanan backend untuk sistem manajemen work order perusahaan, berfokus pada API, infrastruktur cloud, dan arsitektur microservice."
    : item.description
  const highlights = language === "id" && !currentRole
    ? [
      "Mengelola alur Work Order, termasuk perubahan status, validasi teknisi, penjadwalan ulang, pemesanan kembali, dan pembatalan.",
      "Mengembangkan dan memelihara API yang aman untuk platform mobile dan web menggunakan Golang dan MySQL.",
      "Merancang infrastruktur AWS dengan ketersediaan tinggi, termasuk Load Balancer dan strategi Disaster Recovery.",
      "Membangun integrasi microservice dan otomasi alur kerja untuk meningkatkan keandalan proses.",
      "Melakukan deployment layanan dengan Docker dan berkolaborasi melalui alur kerja Git (branch, rebase, CI).",
    ]
    : language === "id" ? ["Bekerja sebagai Backend Developer di Neural Technology."] : item.highlights
  return (
  <motion.article
    variants={itemVariants}
    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8
               hover:bg-white/[0.07] transition-colors duration-300 shadow-lg shadow-black/20"
  >
    {/* Accent line */}
    <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-gradient-to-b from-primary-red to-primary" />

    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
      <div className="flex min-w-0 items-center gap-4">
        {item.logo && (
          <div className="relative h-16 w-36 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white">
            <Image
              src={item.logo}
              alt={`${item.company} logo`}
              fill
              sizes="144px"
              className="object-contain p-2"
            />
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-xl md:text-2xl font-bold text-neutral-100">{language === "id" ? "Backend Developer" : item.role}</h3>
          <p className="text-lg text-text-secondary font-semibold mt-0.5">{item.company}</p>
        </div>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1.5 text-sm text-neutral-400 bg-white/5 border border-white/10 rounded-full px-3 py-1">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {language === "id" && item.period === "Present" ? "Saat ini" : item.period}
      </span>
    </div>

    {/* Description */}
    <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-5">{description}</p>

    {/* Highlights */}
    <ul className="space-y-2.5 mb-5">
      {highlights.map((h, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm md:text-base text-neutral-300">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-red shrink-0" />
          {h}
        </li>
      ))}
    </ul>

    {/* Tech stack pills */}
    <div className="flex flex-wrap gap-2">
      {item.techStack.map((t) => (
        <span
          key={t.name}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full
                     bg-white/5 border border-white/10 text-neutral-300"
        >
          <t.icon className={`w-3.5 h-3.5 ${t.color}`} />
          {t.name}
        </span>
      ))}
    </div>
  </motion.article>
  )
}

const Experience: React.FC = () => {
  const { t } = useLanguage()
  return (
  <motion.section
    id="experience"
    className="py-10 md:py-12 bg-surface-dim rounded-lg border border-outline-variant"
    initial={{ opacity: 0, y: 24, scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, ease }}
  >
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-serif font-medium text-center text-neutral-100 mb-2">
        {t('experienceTitle')}
      </h2>
      <p className="text-center text-neutral-500 text-sm md:text-base mb-8 md:mb-10">
        {t('experienceSub')}
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-6"
      >
        {experiences.map((exp) => (
          <ExperienceCard key={exp.company} item={exp} />
        ))}
      </motion.div>
    </div>
  </motion.section>
  )
}

export default Experience;
