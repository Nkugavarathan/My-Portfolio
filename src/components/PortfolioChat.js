import React, { useEffect, useRef, useState } from "react"
import { FiArrowUp, FiArrowUpRight, FiBriefcase, FiChevronDown, FiCode, FiCpu, FiFileText, FiLayers, FiMail, FiMaximize2, FiMinimize2, FiPlus, FiX } from "react-icons/fi"
import { RiRobot2Line } from "react-icons/ri"
import { Rich } from "./ui"
import { answer } from "../data/assistant"
import { profile } from "../data/portfolio"
import "./PortfolioChat.css"

const topics = [
  [FiCode, "Java projects", "What Java projects have you built?"],
  [FiLayers, "CineBook", "Tell me about CineBook"],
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
      <p>Explore {profile.shortName}’s work, from the tools he uses to the problems he’s solved.</p>
    </div>
    <div className="pc-topics">
      {topics.map(([Icon, label, question]) =>
        <button key={label} onClick={() => ask(question)}><Icon />{label}</button>)}
    </div>
  </>
}

function Turn({ turn, latest, ask }) {
  const { question, text, links, suggestions } = turn
  return <article className="pc-turn">
    <div className="pc-question">{question}</div>
    <div className="pc-author"><RiRobot2Line /> Portfolio guide</div>
    <div className="pc-answer"><Rich text={text} /></div>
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
    <div><strong>Ask My Portfolio</strong><small>Local guide · Ready to chat</small></div>
    <button aria-label="New chat" title="New chat" onClick={reset}><FiPlus /></button>
    <button aria-label={expanded ? "Restore size" : "Expand chat"} onClick={toggle}>
      {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
    </button>
    <button aria-label="Minimize chat" onClick={close}><FiChevronDown /></button>
  </header>
}

function Composer({ input, ask }) {
  const [draft, setDraft] = useState("")
  function send(e) {
    e.preventDefault()
    if (!draft.trim()) return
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
      <button aria-label="Send message" disabled={!draft.trim()}><FiArrowUp /></button>
    </form>
    <small>Public portfolio data · Messages stay in this tab</small>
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

  useEffect(() => {
    if (!open) return
    const log = history.current
    log.scrollTop = turns.length ? log.lastElementChild.offsetTop - 12 : 0
    input.current.focus({ preventScroll: true })
  }, [turns, open, session])

  function ask(question) {
    setTurns(previous => [...previous, { question, ...answer(question, previous[previous.length - 1]?.context) }])
  }
  function close() {
    setOpen(false)
    launcher.current.focus()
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
        reset={() => { setTurns([]); setSession(session + 1) }} close={close} />
      <div className="pc-log" ref={history} role="log" aria-label="Conversation" tabIndex={0}>
        {!turns.length && <Welcome ask={ask} />}
        {turns.map((turn, i) => <Turn key={i} turn={turn} latest={i === turns.length - 1} ask={ask} />)}
      </div>
      <Composer key={session} input={input} ask={ask} />
    </section>
  </div>
}
