import { answer, visitorQuestions, projectQuestions } from "./assistant"
import { projects, certifications, profile } from "./portfolio"

test.each(visitorQuestions)("answers $question and supports its shortcuts", topic => {
  const result = answer(topic.question)
  expect(result.text).toBe(topic.response)
  for (const prompt of result.suggestions) {
    expect(answer(prompt, result.context).text).not.toContain("couldn’t find")
  }
})

test.each(projects)("can explore every $title follow-up", project => {
  const initial = answer(project.title)
  for (const topic of projectQuestions[project.title]) {
    expect(initial.suggestions).toContain(topic.question)
    const response = answer(topic.question, initial.context)
    expect(response.text).toContain(topic.response)
    expect(response.context).toBe(project)
  }
})

test.each([
  ["Hey who are u?", profile.name],
  ["Why should we hire you?", "inventory"],
  ["Which roles are you looking for?", "Full-Stack Developer"],
  ["Show me ur skils", "Java"],
  ["What is your experiance?", "Airentosoft"],
  ["Can you explain your work in plain English?", "cinema"],
  ["What did you do at Airentosoft?", "rental"],
  ["How do you test your code?", "JUnit"],
  ["How do you avoid double bookings in CineBook?", "10 minutes"],
])("understands %s", (question, expected) => {
  expect(answer(question).text).toContain(expected)
})

test.each(["Hi!", "hello", "heyyy", "Good morning"])("welcomes %s", input => {
  expect(answer(input).text).toContain("How are you")
})
test("responds to conversational check-ins", () => {
  expect(answer("How are you?").text).toContain("doing well")
})

test("answers the Java project question", () => {
  expect(answer("What Java projects have you built?").suggestions)
    .toEqual(["CineBook", "POS System", "ConstructFlow", "FitGenius"])
})

test.each(projects)("retrieves $title by name", p => {
  const result = answer("Tell me about " + p.title)
  expect(result.text).toContain(p.description)
  if (p.highlight) expect(result.text).toContain(p.highlight)
})

test.each(["full-stack", "full stack", "fullstack"])("explains %s work", phrase => {
  expect(answer("What is your " + phrase + " experience?").text).toContain("Airentosoft")
})

test("continues from a filtered list", () => {
  const list = answer("Java projects")
  const result = answer("the second one", list.context)
  expect(answer("What stack did it use?", result.context).text).toContain("Bucket4j")
})

test("can leave a project discussion for personal questions", () => {
  const { context } = answer("ConstructFlow")
  expect(answer("What is your tech stack?", context).text).toContain("PHP")
  expect(answer("What roles are you looking for?", context).text).toContain("Software Engineer")
  expect(answer("How can I contact you?", context).contact.phone).toBe(profile.phone)
  expect(answer("Show your resume", context).links[0][1]).toMatch(/pdf/)
})

test("narrows a list to projects with demos", () => {
  const { context } = answer("Java projects")
  expect(answer("Which ones have demos?", context).suggestions).toEqual(["CineBook", "FitGenius"])
})

test("distinguishes missing and available demos", () => {
  expect(answer("demo", answer("POS").context).text).toContain("isn’t listed")
  expect(answer("demo", answer("CineBook").context).links.flat()).toContain(projects[0].demo)
})

test("compares project technologies", () => {
  expect(answer("Compare CineBook and ConstructFlow").text).toContain("Shared tools**  Java, Spring Boot")
})

test("includes every credential link", () => {
  expect(answer("Certifications").links.map(pair => pair[1])).toEqual(certifications.map(c => c.url))
})

test("uses public contact and CV links", () => {
  expect(answer("Contact").contact.email).toBe(profile.email)
  expect(answer("Show me your résumé").links[0][1]).toMatch(/pdf/)
})

test.each([["education", "Sabaragamuwa"], ["leadership", "Cricket"], ["achievements", "HackX"],
  ["skills", "Docker"], ["practices", "MVC"], ["experience", "WordPress"]])("answers %s", (q, term) => {
  expect(answer(q).text).toContain(term)
})

test("does not guess private details", () => {
  const result = answer("What is his salary?")
  expect(result.text).toContain("couldn’t find")
  expect(result.suggestions).toContain("Contact")
})

test.each(["Tell me about your projects", "What projects have you worked on?"])("lists work for %s", q => {
  expect(answer(q).suggestions).toEqual(projects.map(p => p.title))
})
