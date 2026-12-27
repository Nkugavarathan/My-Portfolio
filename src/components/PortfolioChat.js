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
