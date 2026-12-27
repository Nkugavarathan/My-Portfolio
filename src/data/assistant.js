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

function smallTalk(q) {
  if (/^(hi+|hey+|hello+|helo|hai|yo|hiya|good (morning|afternoon|evening)|vanakkam|ayubowan)( there| bot| friend| bro)?$/.test(q))
    return reply("Hi! How are you? I can show you what I’ve built or walk you through my experience.", start)
  if (/how (are you|r u|are u)|hows it going|whats up/.test(q))
    return reply("I’m doing well, thanks for asking! How’s your day going?", start)
  if (/^(im |i am |very |pretty )?(good|great|fine|doing well|awesome|well|cool|nice|happy)( thanks)?$/.test(q))
    return reply("Glad to hear it! Want a quick tour of my portfolio?", ["About " + name, "Featured projects"])
  if (/^(bad|not good|not great|im sad|rough day)$/.test(q))
    return reply("Sorry it’s been a tough day. We can keep it simple if you like.", start)
  if (/^(thanks|thank you|thx|ty|thank u|ok|okay)\b/.test(q) && q.split(" ").length <= 3)
    return reply("You’re welcome! Anything else you’d like to explore?", start)
  if (/^(bye|goodbye|see you|good night)\b/.test(q)) return reply("Thanks for visiting. Have a great day!")
}

function help(q) {
  if (/who are you|your name|what can you do|are you (a |an )?(bot|ai|human)|how do you work|privacy|^help$/.test(q))
    return reply("I’m " + name + "’s portfolio guide. I match questions to public information on this site, right in your browser. Try asking about a project, then ask for its stack or demo.", start)
}

function contact(q) {
  if (/\b(cv|resume|curriculum vitae)\b/.test(q))
    return reply("Here’s my résumé as a PDF.", ["Contact", "Experience"], [["Open résumé", cv]])
  const networks = ["GitHub", "LinkedIn", "HackerRank", "Medium"]
  const requested = networks.filter(label => contains(q, label))
  if (requested.length || /\bsocials?\b/.test(q))
    return reply("You can find me here.", ["Contact", "Résumé"],
      (requested.length ? requested : networks).map(label => [label, profile.socials[label.toLowerCase()]]))
  if (/\b(contact|reach|phone|mobile|call|number|gmail|e ?mail|mail|whats ?app|connect|message|hire|hiring|available|availability|opportunities|freelance)\b/.test(q))
    return {
      ...reply("You can email me, call me or send me a message on WhatsApp. I’d love to hear from you!", ["Social profiles", "Résumé", "Work experience"]),
      contact: { email: profile.email, phone: profile.phone, whatsapp: profile.socials.whatsapp },
    }
}

function work(q) {
  if (/fullstack/.test(q) && /experience|background|work|developer/.test(q))
    return reply("I build React and Next.js interfaces with Java/Spring Boot and MERN backends. During my internship at " + job.company + ", I built a booking engine and connected its frontend to ASP.NET Core APIs.\n\nFor CineBook, I combined React, Spring Boot, MySQL and Stripe.", ["CineBook", "Full Stack projects", "Internship"])
  if (/\b(experience|internship|intern|airentosoft|company|employment|employer|career|worked|work history|work)\b/.test(q))
    return reply(experience.map(j => "**" + j.role + "** at " + j.company + "\n" + j.period + " · " + j.duration +
      "\n\n" + bullets(j.points)).join("\n\n"), ["Full Stack projects", "Education", "Resume"])
}

function background(q) {
  if (/education|university|college|school|degree|study|studying|studies|academic|sabaragamuwa|hartley|undergraduate/.test(q))
    return reply(education.map(e => "**" + e.title + "**\n" + e.place + " · " + e.period).join("\n\n"), ["Certifications", "Achievements"])
  if (/location|based|where.*(from|live|located)|country|colombo/.test(q))
    return reply("I’m based in **" + profile.location + "**.", ["Contact", "Education"])
}

function highlights(q) {
  if (/certif|credential|badge|coursera|udemy/.test(q)) {
    const filtered = certifications.filter(c => clean(c.name + " " + c.issuer).split(" ")
      .some(word => word.length > 2 && !["and", "the", "with", "for"].includes(word) && contains(q, word)))
    const list = filtered.length ? filtered : certifications
    return reply("Select a credential to view it on the issuer’s site.", ["Education", "Skills"],
      list.map(c => [c.name + " · " + c.issuer, c.url]))
  }
  if (/achievement|award|hackathon|hackx|xtreme/.test(q)) return reply(bullets(achievements), ["Leadership", "Certifications"])
  if (/leader|volunteer|ieee|cricket|seds|pearlhack|extracurricular/.test(q)) return reply(bullets(leadership), ["Achievements"])
}

function expertise(q) {
  const group = skills.find(g => clean(g.group).split(" ").some(w => contains(q, w) || contains(q, w.replace(/s$/, ""))))
  if (group) return reply("**" + group.group + "**\n" + group.items.join(", "), ["Skills", "Projects"])
  if (/practices|principles|architecture|patterns|oop|agile|system design/.test(q))
    return reply("**Engineering practices**\n" + practices.join(", "), ["ConstructFlow", "POS System"])
  if (/skills?|stack|technologies|programming languages|frameworks|tools|expertise/.test(q))
    return reply(skills.map(g => "**" + g.group + "**\n" + g.items.join(", ")).join("\n\n"), ["Engineering practices", "Featured projects"])
}

function technology(q) {
  const category = categories.slice(1).find(c => contains(q, c))
  if (category) return listing(byCategory(category), category + " ")
  const tech = [...new Set(projects.flatMap(p => p.tech))].sort((a,b) => b.length - a.length)
    .find(t => contains(q, t.replace(/ \d+$/, "")))
  if (tech) return listing(projects.filter(p => p.tech.includes(tech)), tech + " ")
  const skill = skills.flatMap(g => g.items).find(t => contains(q, t))
  if (skill) return reply("I use **" + skill + "**.", ["Skills", "Experience"])
}

function compare(list) {
  const common = list[0].tech.filter(t => list.every(p => p.tech.includes(t)))
  return reply(list.map(p => "**" + p.title + "** · " + p.subtitle + "\n" + (p.highlight || p.description) +
    "\n" + p.tech.join(", ")).join("\n\n") + (common.length ? "\n\n**Shared tools**  " + common.join(", ") : ""),
    list.map(p => p.title), [], list)
}

function followUp(q, context) {
  if (Array.isArray(context)) {
    const index = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"]
      .findIndex((word, i) => contains(q, word) || q === String(i + 1))
    if (context[index]) return detail(context[index], q)
    if (/compare|difference/.test(q)) return compare(context.slice(0, 2))
  } else if (context && /\b(it|its|this project|that one|demo|video|repo|source|github|stack|technologies|features|show more|tell me more|link|live site)\b/.test(q)) {
    return detail(context, q)
  }
}

function overview(q) {
  if (/how many projects|stats|statistics|numbers/.test(q))
    return reply(bullets(stats.map(s => s.value + " · " + s.label)) + "\n\n" + projects.length + " projects are listed here.", ["Projects"])
  if (/^about$|introduce|who is|whos|profile|bio\b|summary|about (you|yourself|him)$|kugavarathan|strength|interest|why.*hire|background|role/.test(q))
    return reply("**" + profile.name + "** · " + profile.role + "\n" + profile.location +
      "\n\n" + [profile.tagline, ...profile.summary].join("\n\n"), start)
}

function feature(q) {
  const terms = q.split(" ").filter(w => w.length >= 5 &&
    !/^(which|where|about|projects?|portfolio|experience|using|built|their|there|these|those|works|would|could|please|skills|other|software|developer|engineering|technologies)$/.test(w))
  const matches = projects.filter(p => terms.some(t => contains(clean([p.subtitle, p.description, p.highlight].join(" ")), t)))
  if (matches.length) return listing(matches)
}

export function answer(input, context = null) {
  const q = clean(input)
  const named = namedProjects(q)
  if (named.length > 1) return compare(named)
  if (named.length === 1) return detail(named[0], q)
  const direct = smallTalk(q) || help(q) || highlights(q) || followUp(q, context) || background(q)
  if (direct) return direct
  if (/why.*hire|how many projects/.test(q)) return overview(q)
  if (/\b(featured|best|top)\b/.test(q)) return listing(projects.filter(p => p.featured), "featured ")
  if (/\b(demos?|videos?|live sites?)\b/.test(q)) return listing(projects.filter(p => /live/.test(q) ? p.live : p.demo))
  if (/\bprojects?\b/.test(q) && !/experience/.test(q)) {
    const match = technology(q) || feature(q)
    if (match) return match
    if (!q.replace(/\b(what|which|are|the|all|of|your|his|projects?|tell|about|me|show|list|have|you|he|has|built|done|worked|on|more|can|please|some|do|did)\b/g, "").trim())
      return listing(projects)
  }
  const info = contact(q) || work(q) || technology(q) || expertise(q) || feature(q) || overview(q)
  if (info) return info
  if (/^(show |list |show me |what are |tell me about )?(all |more |your |his |the )*(projects?|portfolio|what have you built)$/.test(q))
    return listing(projects)
  return reply("I couldn’t find that in my portfolio. Try a project name or a tool like Spring Boot. You can also contact me directly.", ["Featured projects", "Skills", "Contact"])
}
