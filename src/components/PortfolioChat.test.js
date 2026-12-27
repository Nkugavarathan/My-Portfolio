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
