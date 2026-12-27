const clients = new Map()

module.exports = function allow(ip, now = Date.now()) {
  let window = clients.get(ip)
  if (!window || now >= window.end) {
    if (clients.size >= 4096) {
      for (const [id, entry] of clients) if (now >= entry.end) clients.delete(id)
      if (clients.size >= 4096) return false
    }
    window = { count: 0, end: now + 60000 }
    clients.set(ip, window)
  }
  return ++window.count <= 8
}
