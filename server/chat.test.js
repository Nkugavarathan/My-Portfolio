const { test } = require("node:test")
const assert = require("node:assert/strict")
const { instructions, readQuestion } = require("./guide")
const { extractText } = require("./gemini")
const allow = require("./limit")
const chat = require("../api/chat")

test("grounding uses public project and career details without direct contact fields", () => {
  assert.match(instructions, /CineBook/)
  assert.match(instructions, /Airentosoft/)
  assert.doesNotMatch(instructions, /@gmail|wa\.me|https?:/)
})

test("only known project names reach the model", () => {
  assert.deepEqual(readQuestion({ question: " Hi ", projects: ["CineBook", "fake"], history: "private" }),
    { question: "Hi", currentProjects: ["CineBook"] })
  for (const question of ["", " ", null, {}, "x".repeat(601)]) assert.equal(readQuestion({ question }), null)
})

test("extracts only final model text", () => {
  const content = [{ type: "text", text: "answer" }]
  const steps = [{ type: "thought", content }, { type: "model_output", content }]
  assert.equal(extractText({ steps }), "answer")
  assert.equal(extractText({ steps: steps.slice(0, 1) }), "")
  assert.equal(extractText({ status: "failed", steps }), "")
  assert.equal(extractText({ outputs: content }), "answer")
})

test("rate limit resets after a minute", () => {
  for (let i = 0; i < 8; i++) assert.ok(allow("a", 0))
  assert.equal(allow("a", 1), false)
  assert.ok(allow("b", 1))
  assert.ok(allow("a", 60000))
})

async function request(overrides = {}) {
  const res = {
    setHeader() {},
    status(code) { this.code = code; return this },
    json(body) { this.body = body },
  }
  await chat({ method: "POST", headers: { "content-type": "application/json" },
    body: { question: "How would you fit our team?" }, ...overrides }, res)
  return res
}

delete process.env.GEMINI_API_KEY
test("rejects invalid requests before reaching Gemini", async () => {
  assert.equal((await request({ method: "GET" })).code, 405)
  assert.equal((await request({ headers: {} })).code, 415)
  assert.equal((await request({ headers: { "sec-fetch-site": "cross-site" } })).code, 403)
  assert.equal((await request({ body: {} })).code, 400)
  assert.equal((await request()).code, 503)
})

test("sends grounded non-stored request to Gemini", async t => {
  process.env.GEMINI_API_KEY = "mock"
  process.env.GEMINI_MODEL = "gemini-4-hydrogen"
  t.mock.method(global, "fetch", async (url, options) => {
    assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/interactions")
    const body = JSON.parse(options.body)
    assert.equal(options.headers["x-goog-api-key"], "mock")
    assert.equal(body.model, "gemini-4-hydrogen")
    assert.equal(body.store, false)
    assert.equal(body.system_instruction, instructions)
    return { ok: true, json: async () => ({ outputs: [{ type: "text", text: "My experience" }] }) }
  })
  assert.deepEqual((await request()).body, { text: "My experience" })
})

test("does not expose exception details", async t => {
  process.env.GEMINI_API_KEY = "mock"
  t.mock.method(global, "fetch", async () => { throw new Error("sensitive") })
  const result = await request()
  assert.equal(result.code, 502)
  assert.deepEqual(result.body, { error: "Chat unavailable" })
})
