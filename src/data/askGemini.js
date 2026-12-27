export async function askGemini(question, context, signal) {
  const projects = [context].flat().filter(Boolean).map(project => project.title)
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, projects }),
    signal,
  })
  if (!response.ok) throw new Error("Guide unavailable")
  const { text } = await response.json()
  if (typeof text !== "string" || !text.trim()) throw new Error("Missing response")
  return { text, links: [], suggestions: ["Featured projects", "Résumé", "Contact"], context, generated: true }
}
