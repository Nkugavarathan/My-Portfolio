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
