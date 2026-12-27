const data = require("../src/data/portfolio.js")
const { profile, projects } = data

const facts = {
  name: profile.name, role: profile.role, location: profile.location,
  bio: [profile.tagline, ...profile.summary],
  openRoles: ["Software Engineer", "Full-Stack Developer"],
  experience: data.experience, education: data.education,
  projects: projects.map(({ title, subtitle, description, highlight, tech }) =>
    ({ title, subtitle, description, highlight, tech })),
  skills: data.skills, practices: data.practices, stats: data.stats,
  achievements: data.achievements, leadership: data.leadership,
  credentials: data.certifications.map(({ name, issuer }) => ({ name, issuer })),
}
