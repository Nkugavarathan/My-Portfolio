const { instructions } = require("./guide")

function extractText(result) {
  if (result.status && result.status !== "completed") return ""
  const output = result.steps?.findLast(step => step.type === "model_output")
  const parts = output?.content || result.outputs || []
  return parts.filter(part => part.type === "text" && typeof part.text === "string")
    .map(part => part.text).join("\n").trim().slice(0, 1800)
}

exports.extractText = extractText

exports.generate = async (input, key) => {
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      model: process.env.GEMINI_MODEL || "gemini-4-hydrogen",
      system_instruction: instructions,
      input: JSON.stringify(input),
      store: false,
    }),
  })
  if (!response.ok) throw new Error("Gemini HTTP " + response.status)
  const text = extractText(await response.json())
  if (!text) throw new Error("Missing answer")
  return text
}
