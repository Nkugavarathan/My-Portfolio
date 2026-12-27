const { readQuestion } = require("../server/guide")
const { generate } = require("../server/gemini")
const allow = require("../server/limit")

module.exports = async function chat(req, res) {
  res.setHeader("Cache-Control", "no-store")
  const fail = status => res.status(status).json({ error: "Chat unavailable" })
  if (req.method !== "POST") return fail(405)
  if (req.headers["sec-fetch-site"] === "cross-site") return fail(403)
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return fail(415)
  const input = readQuestion(req.body)
  if (!input) return fail(400)
  const key = process.env.GEMINI_API_KEY
  if (!key) return fail(503)
  const ip = req.headers["x-vercel-forwarded-for"] || req.socket?.remoteAddress
  if (!allow(ip)) return fail(429)
  try {
    const text = await generate(input, key)
    return res.status(200).json({ text })
  } catch {
    return fail(502)
  }
}
