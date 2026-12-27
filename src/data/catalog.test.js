import { byCategory } from "./catalog"

test("React includes versioned tags and excludes Next-only entries", () => {
  const titles = byCategory("React").map(p => p.title)
  expect(titles).toContain("AirportRide Lanka")
  expect(titles).not.toContain("POS System")
})
