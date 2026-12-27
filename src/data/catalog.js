import { projects } from "./portfolio"

export const categories = ["All", "AI", "Full Stack", "Java", "React", "Next.js", "MERN", "WordPress"]

export function matches(project, category) {
  const has = name => project.tech.some(t => t === name || t.startsWith(name + " "))
  switch (category) {
    case "All": return true
    case "AI": return has("Gemini") || has("OpenAI")
    case "MERN": return ["MongoDB", "Express.js", "React", "Node.js"].every(has)
    case "Full Stack": return (has("React") || has("Next.js")) && ["Java", "Node.js", "Prisma"].some(has)
    default: return has(category)
  }
}

export const byCategory = category => projects.filter(p => matches(p, category))
