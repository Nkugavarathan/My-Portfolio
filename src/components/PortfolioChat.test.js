import React, { act } from "react"
import { createRoot } from "react-dom/client"
import PortfolioChat from "./PortfolioChat"
import { profile } from "../data/portfolio"

test("launch, ask, expand, minimize, resume and clear", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true
  const host = document.createElement("div")
  document.body.appendChild(host)
  const root = createRoot(host)
  const click = label => act(() => host.querySelector('[aria-label="' + label + '"]').click())
  try {
    act(() => root.render(<PortfolioChat />))
    click("Ask My Portfolio")
    expect(document.activeElement).toBe(host.querySelector("textarea"))
    act(() => host.querySelector(".pc-topics button").click())
    expect(host.textContent).toContain("ConstructFlow")
    click("Expand chat")
    expect(host.querySelector(".pc-wide")).toBeTruthy()
    click("Minimize chat")
    expect(host.querySelector("section").hidden).toBe(true)
    click("Ask My Portfolio")
    expect(host.textContent).toContain("ConstructFlow")
    click("New chat")
    expect(host.textContent).not.toContain("ConstructFlow")
    act(() => host.querySelector(".pc-topics button:last-child").click())
    expect(host.textContent).toContain("email me")
    const links = Array.from(host.querySelectorAll(".pc-contact a"), a => a.href)
    expect(links).toEqual([
      "mailto:" + profile.email,
      "tel:" + profile.phone.replace(/ /g, ""),
      "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(profile.email),
      profile.socials.whatsapp,
    ])
    click("Copy phone")
    expect(window.getSelection().toString()).toBe(profile.phone)
  } finally {
    act(() => root.unmount())
    host.remove()
    delete global.IS_REACT_ACT_ENVIRONMENT
  }
})

test("local questions skip Gemini and reset cancels an unanswered request", async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true
  const original = global.fetch
  let resolve
  global.fetch = jest.fn(() => new Promise(done => { resolve = done }))
  const host = document.createElement("div")
  const root = createRoot(host)
  function submit(value) {
    const field = host.querySelector("textarea")
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set.call(field, value)
      field.dispatchEvent(new Event("input", { bubbles: true }))
    })
    act(() => host.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })))
  }
  try {
    act(() => root.render(<PortfolioChat />))
    act(() => host.querySelector(".pc-launch").click())
    submit("CineBook")
    expect(global.fetch).not.toHaveBeenCalled()
    submit("How would you adapt it for a larger team?")
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toBe("/api/chat")
    expect(JSON.parse(options.body).projects).toEqual(["CineBook"])
    act(() => host.querySelector('[aria-label="New chat"]').click())
    expect(options.signal.aborted).toBe(true)
    await act(async () => { resolve({ ok: true, json: async () => ({ text: "stale answer" }) }) })
    expect(host.textContent).not.toContain("stale answer")
    global.fetch.mockResolvedValueOnce({ ok: false })
    await act(async () => { submit("How would you adapt it?") })
    expect(host.textContent).toContain("Gemini is unavailable")
  } finally {
    act(() => root.unmount())
    global.fetch = original
    delete global.IS_REACT_ACT_ENVIRONMENT
  }
})
