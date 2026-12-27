const { instructions } = require("./guide")

function extractText(result) {
  if (result.status && result.status !== "completed") return ""
  const output = result.steps?.findLast(step => step.type === "model_output")
  const parts = output?.content || result.outputs || []
  return parts.filter(part => part.type === "text" && typeof part.text === "string")
    .map(part => part.text).join("\n").trim().slice(0, 1800)
}

exports.extractText = extractText
