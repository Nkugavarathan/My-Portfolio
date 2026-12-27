import {
  profile, stats, experience, education, projects, skills, practices,
  achievements, leadership, certifications,
} from "./portfolio"
import { byCategory, categories } from "./catalog"
import cv from "../Assets/kugavarathan.pdf"

const clean = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'.]/g, "")
  .replace(/[^a-z0-9]+/g, " ").trim()
  .replace(/\bfull stack\b/g, "fullstack").replace(/\bnext js\b/g, "nextjs")
  .replace(/\breactjs\b/g, "react").replace(/\bspringboot\b/g, "spring boot")
const contains = (q, term) => (" " + q + " ").includes(" " + clean(term) + " ")
const reply = (text, suggestions = [], links = [], context = null) => ({ text, suggestions, links, context })
const bullets = items => items.map(s => "• " + s).join("\n")
const name = profile.shortName
const job = experience[0]
const start = ["Java projects", "Work experience", "Show skills"]

const aliases = {
  CineBook: ["cine book", "movie booking", "cinema"],
  "POS System": ["pos", "supermarket", "point of sale"],
  ConstructFlow: ["construct flow", "construction"],
  "AirportRide Lanka": ["airportride", "airport ride", "airport transfer"],
  FitGenius: ["fit genius", "fitness tracker"],
  "VARA Fashion": ["vara"],
  "AI Career Coach": ["career coach"],
  "Nellai Styles": ["nellai", "woocommerce"],
}
const namedProjects = q => projects.filter(p =>
  [p.title, ...(aliases[p.title] || [])].some(t => contains(q, t)))

function detail(p, q) {
  const links = [["GitHub", p.github], ["Watch demo", p.demo], ["Live site", p.live]].filter(([, url]) => url)
  const stack = "**Stack**  " + p.tech.join(", ")
  let body = [p.description, p.highlight, stack].filter(Boolean).join("\n\n")
  if (/\b(stack|technologies|tech|frameworks|languages)\b/.test(q)) body = stack
  else if (/\b(demo|video|live|github|repo|source|link)\b/.test(q)) {
    const missing = (/demo|video/.test(q) && !p.demo) || (/github|repo|source/.test(q) && !p.github) || (/live/.test(q) && !p.live)
    body = missing ? "That link isn’t listed. Here’s what’s available." : "Here’s where you can explore it."
  }
  return reply("**" + p.title + "** · " + p.subtitle + "\n\n" + body,
    ["More projects", "Work experience"], links, p)
}

function listing(list, label = "") {
  if (!list.length) return reply("I couldn’t find a matching project in this portfolio.", start)
  if (list.length === 1) return detail(list[0], "")
  return reply("Here are " + list.length + " " + label + "projects you can explore.\n\n" +
    bullets(list.map(p => "**" + p.title + "** — " + p.subtitle)),
    list.map(p => p.title), [], list)
}
