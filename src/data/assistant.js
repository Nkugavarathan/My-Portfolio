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
