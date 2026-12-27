import React, { act } from "react"
import { createRoot } from "react-dom/client"
import { Projects } from "./components/Sections"

jest.mock("react-github-calendar", () => () => null)
jest.mock("./components/ui", () => ({
  Section: ({ children }) => children,
  Reveal: ({ children }) => children,
  Rich: ({ text }) => text,
  Chip: ({ children }) => children,
}))

test("filters apply to both card groups and reset to all projects", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true
  const host = document.createElement("div")
  const root = createRoot(host)
  const select = label => act(() => Array.from(host.querySelectorAll("button"))
    .find(button => button.textContent.startsWith(label)).click())
  try {
    act(() => root.render(<Projects />))
    select("AI")
    expect(host.textContent).toContain("AI Chatbot")
    expect(host.textContent).not.toContain("CineBook")
    expect(host.textContent).not.toContain("More projects")
    select("Java")
    expect(host.textContent).toContain("FitGenius")
    expect(host.textContent).toContain("CineBook")
    expect(host.textContent).not.toContain("AI Chatbot")
    select("All")
    select("Show all")
    expect(host.textContent).toContain("Nellai Styles")
  } finally {
    act(() => root.unmount())
    delete global.IS_REACT_ACT_ENVIRONMENT
  }
})
