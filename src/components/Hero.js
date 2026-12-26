import React from "react"
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"
import { SiHackerrank, SiMedium } from "react-icons/si"
import { Rich } from "./ui"
import { profile } from "../data/portfolio"
import photo from "../Assets/profile-cutout.png"

export const socialLinks = [
  { href: profile.socials.github, label: "GitHub", icon: <FiGithub /> },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: <FiLinkedin /> },
  {
    href: profile.socials.hackerrank,
    label: "HackerRank",
    icon: <SiHackerrank />,
  },
  { href: profile.socials.medium, label: "Medium", icon: <SiMedium /> },
  { href: profile.socials.email, label: "Email", icon: <FiMail /> },
  { href: profile.socials.whatsapp, label: "WhatsApp", icon: <FaWhatsapp /> },
]

export default function Hero() {
  return (
    <section id="home">
      <div className="container cover">
        <div className="intro">
          <p className="byline">{profile.name}</p>
          <h1>
            Software
            <br />
            Engineer<span>.</span>
          </h1>
          <p className="deck">
            <Rich text={profile.tagline} />
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">
              View projects <FiArrowDownRight />
            </a>
            <a className="talk" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div
          className="portrait"
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty(
              "--tilt",
              ((e.clientX - box.left) / box.width - 0.5) * 16 + "deg",
            )
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
        >
          <div className="path" aria-hidden="true" />
          <svg className="burst" viewBox="-50 -50 100 100" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <rect
                key={i}
                x="-4"
                y="-50"
                width="8"
                height="100"
                transform={"rotate(" + i * 15 + ")"}
              />
            ))}
          </svg>
          <img src={photo} alt={profile.name} />
          <div className="path foreground" aria-hidden="true" />
          {socialLinks.slice(0, 2).map((link) => (
            <a
              className="satellite"
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.icon}
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
      <div className="container folio mono">
        <span>◉ &nbsp; {profile.location}</span>
        <a href="#about">Scroll to explore ↓</a>
      </div>
    </section>
  )
}
