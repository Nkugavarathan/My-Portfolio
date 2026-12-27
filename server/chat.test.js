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
