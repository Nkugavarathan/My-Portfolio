import React, { useState } from "react"
import GitHubCalendar from "react-github-calendar"
import {
  FiArrowUpRight,
  FiAward,
  FiMonitor, FiServer, FiDatabase, FiGitBranch, FiTool, FiPause,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiGithub,
  FiPlay,
  FiUsers,
} from "react-icons/fi"
import { Section, Reveal, Chip, Rich } from "./ui"
import {
  profile,
  education,
  experience,
  projects,
  skills,
  practices,
  achievements,
  leadership,
  certifications,
} from "../data/portfolio"
import { techIcons } from "./techIcons"
import { useTheme } from "../theme"

export function About() {
  return (
    <Section id="about" eyebrow="01" title="About me">
      <div className="about-grid">
        <Reveal className="about-text">
          {profile.summary.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
        </Reveal>

        <Reveal className="edu-list" delay={0.1}>
          <h3 className="card-label">
            <FiBookOpen aria-hidden="true" /> Education
          </h3>
          {education.map((e) => (
            <div key={e.title} className="edu-item">
              <strong>{e.title}</strong>
              <span>{e.place}</span>
              <span className="muted mono">{e.period}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="02" title="Experience">
      <div className="timeline">
        {experience.map((job) => (
          <Reveal key={job.role + job.company} className="timeline-item">
            <div className="card job-card">
              <div className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="accent">{job.company}</p>
                </div>
                <div className="job-period mono">
                  {job.period}
                  <span className="muted"> · {job.duration}</span>
                </div>
              </div>
              {job.points?.length > 0 && (
                <ul className="job-points">
                  {job.points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ul>
              )}
              {job.tags?.length > 0 && (
                <div className="chip-row">
                  {job.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> Code
        </a>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer">
          <FiArrowUpRight aria-hidden="true" /> Live site
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer">
          <FiPlay aria-hidden="true" /> Demo
        </a>
      )}
    </div>
  )
}

export function Projects() {
  const [showAll, setShowAll] = useState(false)
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  const visibleOthers = showAll ? others : others.slice(0, 3)

  return (
    <Section
      id="projects"
      eyebrow="03"
      title="Selected projects"
      intro="Systems I designed and built end to end. Each one is built around a real engineering problem: concurrency, payments, permissions or live data."
    >
      <div className="featured-grid">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08} className="card project-card featured">
            <div className="project-top">
              <span className="project-index mono">0{i + 1}</span>
              <ProjectLinks project={p} />
            </div>
            <h3>{p.title}</h3>
            <p className="project-subtitle">{p.subtitle}</p>
            <p>
              <Rich text={p.description} />
            </p>
            {p.highlight && (
              <p className="project-highlight">
                <FiCheckCircle aria-hidden="true" />
                <span>
                  <Rich text={p.highlight} />
                </span>
              </p>
            )}
            <div className="chip-row">
              {p.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="subhead">
        <h3>More projects</h3>
      </Reveal>
      <div className="mini-grid">
        {visibleOthers.map((p) => (
          <Reveal key={p.title} className="card project-card mini">
            <h4>{p.title}</h4>
            <p className="project-subtitle">{p.subtitle}</p>
            <p>
              <Rich text={p.description} />
            </p>
            <div className="chip-row">
              {p.tech.slice(0, 5).map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            <ProjectLinks project={p} />
          </Reveal>
        ))}
      </div>
      {others.length > 3 && (
        <div className="center">
          <button className="btn btn-secondary" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show less" : `Show all ${others.length} projects`}
            <FiChevronDown
              aria-hidden="true"
              style={{ transform: showAll ? "rotate(180deg)" : "none", transition: "transform .3s" }}
            />
          </button>
        </div>
      )}
    </Section>
  )
}

const calendarThemes = {
  dark: { level0: "#1a2233", level1: "#1e2f6b", level2: "#2c4bb0", level3: "#4a74f2", level4: "#9db8ff" },
  light: { level0: "#e8ebf2", level1: "#bfcffb", level2: "#86a5f5", level3: "#4a74f2", level4: "#2447b8" },
}


const stackRows = [
  [[1, FiMonitor], [0, FiServer], [2, FiDatabase]],
  [[3, FiGitBranch], [4, FiTool]],
]

const orbitTracks = [
  ["Java", "Spring Boot", ".NET Core", "React", "Next.js", "Node.js", "Express.js", "PHP"],
  ["MySQL", "Git", "PostgreSQL", "Tailwind CSS", "MongoDB", "JavaScript", "Docker",
    "Figma", "GitHub", "JUnit 5", "Playwright", "Postman", "WordPress", "Spring Security"],
]

function StackOrbit() {
  return (
    <div className="stack-orbit" aria-hidden="true">
      {orbitTracks.map(track => (
        <div className="stack-track" key={track[0]}>
          {track.map((name, index) => {
            const [Logo, color] = techIcons[name]
            return (
              <span key={name} style={{ "--start": (100 * index / track.length) + "%" }}>
                <Logo color={color} />
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function Branches({ count, reverse }) {
  const ends = count === 3 ? [100, 300, 500] : [150, 450]
  return (
    <svg className="stack-lines" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
      {ends.map((x, position) => {
        const bend = Math.sign(x - 300) * 12
        const d = bend
          ? `M300 0 V18 q0 12 ${bend} 12 H${x - bend} q${bend} 0 ${bend} 12 V60`
          : "M300 0 V60"
        return (
          <g key={x} transform={reverse ? "translate(0 60) scale(1 -1)" : undefined}>
            <path d={d} />
            {count === 3 && !reverse && (
              <circle className="signal" r="3" style={{ offsetPath: `path("${d}")`, "--step": position }} />
            )}
          </g>
        )
      })}
    </svg>
  )
}

function SkillMap() {
  const [paused, setPaused] = useState(false)
  return (
    <div className={paused ? "stack-map paused" : "stack-map"}>
      <StackOrbit />
      <button type="button" className="stack-toggle" aria-label={paused ? "Resume animation" : "Pause animation"}
        onClick={() => setPaused(!paused)}>
        {paused ? <FiPlay /> : <FiPause />}
      </button>
      <div className="stack-root">
        <img src={process.env.PUBLIC_URL + "/nk.svg"} alt="NK" width="32" height="32" />
        Full-stack development
      </div>
      {stackRows.map(row => (
        <React.Fragment key={row.length}>
          <Branches count={row.length} />
          <div className="stack-row">
            {row.map(([index, Icon], position) => {
              const { group, items } = skills[index]
              return (
                <div className="stack-node" key={group} style={row.length === 3 ? { "--step": position } : undefined}>
                  <h3><Icon aria-hidden="true" />{group}</h3>
                  <ul>
                    {items.map(item => {
                      const [Logo, color] = techIcons[item] || []
                      return (
                        <li key={item}>
                          {Logo && <Logo aria-hidden="true" color={color} />}
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
          <Branches count={row.length} reverse />
        </React.Fragment>
      ))}
      <div className="stack-end">
        <h3>Engineering practices</h3>
        <p>{practices.join("  \u00b7  ")}</p>
      </div>
    </div>
  )
}

export function Skills() {
  const { theme } = useTheme()
  return (
    <Section id="skills" eyebrow="04" title="Skills & tools">
      <SkillMap />

      <Reveal className="card github-card">
        <h3 className="card-label">
          <FiGithub aria-hidden="true" /> <a href={profile.socials.github}>GitHub contributions ↗</a>
        </h3>
        <div className="github-calendar">
          <GitHubCalendar
            username="Nkugavarathan"
            blockSize={12}
            blockMargin={4}
            fontSize={13}
            theme={calendarThemes[theme]}
          />
        </div>
      </Reveal>
    </Section>
  )
}

export function Highlights() {
  return (
    <Section id="highlights" eyebrow="05" title="Leadership & achievements">
      <div className="highlights-grid">
        <Reveal className="card list-card">
          <h3 className="card-label">
            <FiAward aria-hidden="true" /> Achievements
          </h3>
          <ul>
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="card list-card" delay={0.06}>
          <h3 className="card-label">
            <FiUsers aria-hidden="true" /> Volunteering & leadership
          </h3>
          <ul>
            {leadership.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="card list-card wide" delay={0.12}>
          <h3 className="card-label">
            <FiCheckCircle aria-hidden="true" /> Certifications
          </h3>
          <ul className="cert-grid">
            {certifications.map((c) => (
              <li key={c.name}>
                <a
                  className="cert-link"
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="cert-text">
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-issuer">{c.issuer}</span>
                  </span>
                  <FiArrowUpRight aria-hidden="true" className="cert-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
