import React, { useEffect, useState } from "react"
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi"
import { CvButton } from "./ui"
import { useTheme } from "../theme"
import { profile } from "../data/portfolio"

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = ["home", ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const update = () => {
      const current = sections
        .filter(
          (section) =>
            section.getBoundingClientRect().top <= window.innerHeight * 0.4,
        )
        .pop()
      setActive(current?.id || "home")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.key === "Escape" || window.innerWidth > 940) setOpen(false)
    }
    window.addEventListener("keydown", close)
    window.addEventListener("resize", close)
    return () => {
      window.removeEventListener("keydown", close)
      window.removeEventListener("resize", close)
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
          <img width="36" height="36" src={process.env.PUBLIC_URL + "/nk.svg"} alt={profile.initials} />
          <span className="logo-text">{profile.shortName}</span>
        </a>

        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={active === link.id ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="nav-cv-mobile">
            <CvButton />
          </div>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <div className="nav-cv-desktop">
            <CvButton variant="ghost" label="Resume" />
          </div>
          <button
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
