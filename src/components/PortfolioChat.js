import React, { useEffect, useRef, useState } from "react"
import {
  FiArrowUp, FiArrowUpRight, FiBriefcase, FiCheck, FiChevronDown, FiCode, FiCopy, FiCpu,
  FiFileText, FiUser, FiMail, FiMaximize2, FiMinimize2, FiPhone, FiPlus, FiX,
} from "react-icons/fi"
import { RiRobot2Line, RiWhatsappLine } from "react-icons/ri"
import { Rich } from "./ui"
import { answer } from "../data/assistant"
import { askGemini } from "../data/askGemini"
import { profile } from "../data/portfolio"
import "./PortfolioChat.css"

const topics = [
  [FiCode, "Java projects", "What Java projects have you built?"],
  [FiUser, "About me", "Tell me about yourself"],
  [FiBriefcase, "Experience", "What is your full-stack experience?"],
  [FiCpu, "AI projects", "Show me AI projects"],
  [FiFileText, "Résumé", "Show me your résumé"],
  [FiMail, "Contact", "How can I contact you?"],
]

function Welcome({ ask }) {
  return <>
    <div className="pc-welcome">
      <RiRobot2Line aria-hidden="true" />
      <h3>Hi! What would you like to know?</h3>
      <p>I’m {profile.shortName}. Ask me about my projects, the tools I use or how to get in touch.</p>
    </div>
    <div className="pc-topics">
      {topics.map(([Icon, label, question]) =>
        <button key={label} onClick={() => ask(question)}><Icon />{label}</button>)}
    </div>
  </>
}

function ContactCard({ details: { email, phone, whatsapp } }) {
  const [status, setStatus] = useState("")
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(""), 3000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy(value, label, button) {
    const target = button.previousElementSibling.querySelector("span")
    try {
      await navigator.clipboard.writeText(value)
      setStatus(label + " copied")
    } catch {
      const range = document.createRange()
      range.selectNodeContents(target)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus("Text selected. Use Copy on your device.")
    }
  }

  return <div className="pc-contact">
    {[
      [FiMail, "Email", email, "mailto:" + email],
      [FiPhone, "Phone", phone, "tel:" + phone.replace(/[^+\d]/g, "")],
    ].map(([Icon, label, value, href]) =>
      <div className="pc-detail" key={label}>
        <a href={href}><Icon /><strong>{label}</strong><span>{value}</span></a>
        <button title={"Copy " + label.toLowerCase()} aria-label={"Copy " + label.toLowerCase()}
          onClick={e => copy(value, label, e.currentTarget)}>
          {status === label + " copied" ? <FiCheck /> : <FiCopy />}
        </button>
      </div>
    )}
    <div className="pc-actions">
      <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email)}
        target="_blank" rel="noopener noreferrer"><FiMail /> Gmail</a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer"><RiWhatsappLine /> WhatsApp</a>
    </div>
    <div role="status">{status}</div>
  </div>
}

function Turn({ turn, latest, ask }) {
  const { question, text, links, suggestions } = turn
  return <article className="pc-turn">
    <div className="pc-question">{question}</div>
    <div className="pc-author"><RiRobot2Line /> {turn.generated ? "Gemini · AI response" : "Portfolio guide"}</div>
    <div className="pc-answer"><Rich text={text} /></div>
    {turn.contact && <ContactCard details={turn.contact} />}
    {links.length > 0 && <div className="pc-links">
      {links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">
        {label}<FiArrowUpRight />
      </a>)}
    </div>}
    {latest && <div className="pc-prompts">
      {suggestions.map(prompt => <button key={prompt} onClick={() => ask(prompt)}>{prompt}</button>)}
    </div>}
  </article>
}

function Header({ expanded, toggle, reset, close }) {
  return <header className="pc-header">
    <span className="pc-avatar"><RiRobot2Line /></span>
    <div><strong>Ask My Portfolio</strong><small>Portfolio guide · Ready to chat</small></div>
    <button aria-label="New chat" title="New chat" onClick={reset}><FiPlus /></button>
    <button aria-label={expanded ? "Restore size" : "Expand chat"} onClick={toggle}>
      {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
    </button>
    <button aria-label="Minimize chat" onClick={close}><FiChevronDown /></button>
  </header>
}

function Composer({ input, ask, busy }) {
  const [draft, setDraft] = useState("")
  function send(e) {
    e.preventDefault()
    if (busy || !draft.trim()) return
    ask(draft.trim())
    setDraft("")
  }
  return <div className="pc-bottom">
    <form onSubmit={send}>
      <textarea ref={input} rows={1} maxLength={600} aria-label="Message portfolio guide"
        placeholder="Ask about a project, skill or role…" value={draft}
        onChange={e => setDraft(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) send(e)
        }} />
      <button aria-label="Send message" disabled={busy || !draft.trim()}><FiArrowUp /></button>
    </form>
    <small>Unmatched questions and project titles may go to Gemini. Avoid private details.</small>
  </div>
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [turns, setTurns] = useState([])
  const [session, setSession] = useState(0)
  const launcher = useRef(null)
  const input = useRef(null)
  const history = useRef(null)
  const request = useRef(null)
  const busy = !!turns[turns.length - 1]?.pending

  useEffect(() => () => {
    request.current?.abort()
    request.current = null
  }, [])

  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    const panel = history.current.parentElement
    function fitKeyboard() {
      panel.style.setProperty("--pc-height", viewport.height + "px")
      panel.style.setProperty("--pc-top", viewport.offsetTop + "px")
    }
    fitKeyboard()
    viewport.addEventListener("resize", fitKeyboard)
    viewport.addEventListener("scroll", fitKeyboard)
    return () => {
      viewport.removeEventListener("resize", fitKeyboard)
      viewport.removeEventListener("scroll", fitKeyboard)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const log = history.current
    log.scrollTop = turns.length ? log.lastElementChild.offsetTop - 12 : 0
    if (!window.matchMedia?.("(pointer: coarse)").matches) input.current.focus({ preventScroll: true })
  }, [turns, open, session])

  async function ask(question) {
    if (request.current) return
    const context = turns[turns.length - 1]?.context
    const local = answer(question, context)
    if (!local.needsGemini) {
      setTurns(previous => [...previous, { question, ...local }])
      return
    }
    const controller = new AbortController()
    request.current = controller
    const timeout = setTimeout(() => controller.abort(), 20000)
    const pending = { question, pending: true, text: "Checking my portfolio with Gemini…", links: [], suggestions: [] }
    setTurns(previous => [...previous, pending])
    let result
    try {
      result = await askGemini(question, context, controller.signal)
    } catch {
      result = { ...local, text: "Gemini is unavailable right now. " + local.text }
    } finally {
      clearTimeout(timeout)
    }
    if (request.current !== controller) return
    request.current = null
    setTurns(previous => previous.map(turn => turn === pending ? { question, ...result } : turn))
  }
  function reset() {
    request.current?.abort()
    request.current = null
    setTurns([])
    setSession(session + 1)
  }
  function close() {
    setOpen(false)
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }))
  }

  return <div className="pc" onKeyDown={e => { if (e.key === "Escape") close() }}>
    <button ref={launcher} className="pc-launch" aria-expanded={open}
      aria-label={open ? "Close portfolio chat" : "Ask My Portfolio"}
      onClick={() => open ? close() : setOpen(true)}>
      {open ? <FiX /> : <RiRobot2Line />}
    </button>
    <section hidden={!open} className={"pc-panel" + (expanded ? " pc-wide" : "")}
      role="dialog" aria-label="Ask My Portfolio">
      <Header expanded={expanded} toggle={() => setExpanded(!expanded)}
        reset={reset} close={close} />
      <div className="pc-log" ref={history} role="log" aria-label="Conversation" tabIndex={0}>
        {!turns.length && <Welcome ask={ask} />}
        {turns.map((turn, i) => <Turn key={i} turn={turn} latest={i === turns.length - 1} ask={ask} />)}
      </div>
      <Composer key={session} input={input} ask={ask} busy={busy} />
    </section>
  </div>
}
