import React from "react"

function Cinema() {
  return (
    <>
      <path d="M66 25 Q180 -1 294 25" strokeWidth="4" />
      {Array.from({ length: 36 }, (_, i) => {
        const col = i % 12
        const x = 61 + col * 19 + Math.floor(col / 4) * 15
        const y = 42 + Math.floor(i / 12) * 24
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="13" height="12" rx="4" className="scene-tint" />
            <path d="M-1 8v4q0 3 3 3h9q3 0 3-3V8" />
          </g>
        )
      })}
      {[0, 1, 2].map(i => (
        <rect key={i} x={152 + 19 * i} y="66" width="13" height="12" rx="4"
          className="seat-booked" style={{ animationDelay: i * .32 + "s" }} />
      ))}
    </>
  )
}

function Checkout() {
  return (
    <>
      <path d="M99 36V20h18m126 0h18v16M99 84v16h18m126 0h18V84" strokeWidth="3" />
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} d={`M${118 + 4 * i} 34v52`} strokeWidth={[1, 3, 2, 1, 2, 3, 1][i % 7]} />
      ))}
      <path className="checkout-beam" d="M86 60h188" strokeWidth="3" />
    </>
  )
}

function Schedule() {
  return (
    <>
      <path d="M66 18v84m46-84v84m46-84v84m46-84v84m46-84v84m46-84v84"
        strokeDasharray="2 5" opacity=".35" />
      <path d="M136 30h12v30h10m60 0h12v30h12" />
      {[[66, 70], [158, 60], [242, 54]].map(([x, width], i) => (
        <g key={x} transform={`translate(${x} ${23 + i * 30})`}>
          <rect width={width} height="14" rx="5" className="scene-tint" />
          <rect width={width} height="14" rx="5" className="task-progress"
            style={{ animationDelay: i * 1.1 + "s" }} />
        </g>
      ))}
    </>
  )
}

function Transfer() {
  const route = "M65 88H111Q127 88 127 72V55Q127 39 143 39H191Q207 39 207 55V65Q207 81 223 81H246Q262 81 262 65V49Q262 33 278 33H298"
  return (
    <>
      <path d="M45 49h58l34 47h51l28-70h113M86 12v96m72-96v96m80-96v96m44-96v96M39 66h275M48 22h104m64 77h98"
        opacity=".18" strokeWidth="4" />
      <path d={route} strokeDasharray="3 5" />
      <path d={route} className="transfer-trail" pathLength="100" strokeWidth="4" />
      <circle cx="65" cy="88" r="6" fill="var(--bg-elev)" strokeWidth="3" />
      <path d="M298 33c-3-4-10-11-10-17a10 10 0 0 1 20 0c0 6-7 13-10 17Z" fill="currentColor" />
      <circle cx="298" cy="16" r="4" fill="var(--bg-elev)" stroke="none" />
    </>
  )
}

const scenes = { CineBook: Cinema, "POS System": Checkout, ConstructFlow: Schedule, "AirportRide Lanka": Transfer }

export default function ProjectScene({ title }) {
  const Scene = scenes[title]
  if (!Scene) return null
  return (
    <div className="project-scene" aria-hidden="true">
      <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round">
        <Scene />
      </svg>
    </div>
  )
}
