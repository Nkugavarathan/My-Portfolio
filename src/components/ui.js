import React, { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { FiAward, FiBriefcase, FiDownload, FiFolder, FiLayers, FiMail, FiUser } from "react-icons/fi"
import cv from "../Assets/kugavarathan.pdf"

export function Reveal({ children, delay = 0, className, as = "div" }) {
  const Tag = motion[as]
  const reduced = useReducedMotion()
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export function DotWave() {
  const ref = useRef(null)
  const visible = useInView(ref)
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className="dot-wave" aria-hidden="true">
      {visible && !reduced && Array.from({ length: 104 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${-i * 0.16}s` }} />
      ))}
    </div>
  )
}

const sectionIcons = {
  about: FiUser,
  experience: FiBriefcase,
  projects: FiFolder,
  skills: FiLayers,
  highlights: FiAward,
  contact: FiMail,
}

export function SectionBadge({ id, children }) {
  const Icon = sectionIcons[id]
  return (
    <span className="eyebrow">
      {Icon && <Icon aria-hidden="true" />}
      <span>{children}</span>
    </span>
  )
}

export function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="section">
      <DotWave />
      <div className="container">
        <Reveal className="section-head">
          <SectionBadge id={id}>{eyebrow}</SectionBadge>
          <h2 className="section-title">{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function CvButton({ variant = "primary", label = "Download CV" }) {
  return (
    <a
      className={`btn btn-${variant}`}
      href={cv}
      download="Kugavarathan_CV.pdf"
    >
      <FiDownload aria-hidden="true" />
      {label}
    </a>
  )
}

// Renders text with **double-asterisk** parts highlighted, so skimmers catch key terms.
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="hl">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  )
}

export function Chip({ children }) {
  return <span className="chip">{children}</span>
}
