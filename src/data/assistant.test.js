import { answer } from "./assistant"
import { projects, certifications, profile } from "./portfolio"

test.each(["Hi!", "hello", "heyyy", "Good morning"])("welcomes %s", input => {
  expect(answer(input).text).toContain("How are you")
})
test("responds to conversational check-ins", () => {
  expect(answer("How are you?").text).toContain("doing well")
})
