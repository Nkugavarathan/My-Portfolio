import {
  profile, stats, experience, education, projects, skills, practices,
  achievements, leadership, certifications,
} from "./portfolio"
import { byCategory, categories } from "./catalog"
import cv from "../Assets/kugavarathan.pdf"

const clean = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'.]/g, "")
  .replace(/[^a-z0-9]+/g, " ").trim()
  .replace(/\bfull stack\b/g, "fullstack").replace(/\bnext js\b/g, "nextjs")
  .replace(/\breactjs\b/g, "react").replace(/\bspringboot\b/g, "spring boot")
const contains = (q, term) => (" " + q + " ").includes(" " + clean(term) + " ")
const reply = (text, suggestions = [], links = [], context = null) => ({ text, suggestions, links, context })
const bullets = items => items.map(s => "• " + s).join("\n")
const name = profile.shortName
const job = experience[0]
const start = ["About me", "Why hire you?", "Featured projects"]

// Visitor questions are matched in order. Keep specific questions ahead of broad topics.
export const visitorQuestions = [
  {
    question: "My journey",
    match: /your journey|career timeline|your story|how did you get started|walk me through your background|your path|my journey/,
    response: `I studied Physical Science at ${education[1].place} and completed my A Levels in 2021. In July 2023, I started my computing degree at ${education[0].place}.\n\nI then spent ${job.duration} at ${job.company} as a ${job.role}. Today my main focus is backend development, especially booking systems and applications that keep track of payments or inventory.`,
    suggestions: ["Education", "Internship duties", "Career goals"],
  },
  {
    question: "What is your strongest stack?",
    match: /strongest (stack|language|technology|skill)|main (stack|language|technology|skill)|primary (language|stack)|speciali[sz]|most comfortable|focus area|your focus/,
    response: "My main focus is **Java and Spring Boot** with MySQL or PostgreSQL. I use that combination for things like booking seats, managing stock and approving expenses.\n\nOn the frontend I work with React and Next.js. CineBook is a good example if you want to see both sides together.",
    suggestions: ["Java projects", "Backend skills", "Frontend skills"],
  },
  {
    question: "What is your biggest technical challenge?",
    match: /technical challenge|problems have you solved|problem solving|solve problems|technical problem|engineering challenge/,
    response: "One challenge I’ve worked on is keeping data correct when requests arrive together. In CineBook, two people can try to reserve the same seat. In ConstructFlow, two reviewers can act on different versions of a record.\n\nI used database locks for seats and version checks for approvals. The right choice depends on whether the second person should wait or review a newer version.",
    suggestions: ["CineBook seat holds", "ConstructFlow approvals", "How do you test?"],
  },
  {
    question: "Where can I see your writing?",
    match: /your writing|your articles|your blog|do you write|read your posts/,
    response: "You can find my Medium profile below. I’ve also worked on the software behind publishing, including an AI-powered blog CMS during my internship.",
    suggestions: ["Medium", "Internship AI work", "Social profiles"],
  },
  {
    question: "About me",
    match: /who are you\b|your (full )?name|introduce|tell me about (you|yourself|him)\b|who is kugavarathan|about kugavarathan|quick (intro|summary|tour)|^about( me| you)?$|^bio$|30 seconds|in a nutshell|what do you do$|elevator pitch|start here/,
    response: `I’m **${profile.name}**, a software engineer based in ${profile.location}. I’m a fourth-year computing student with a particular interest in backend development.\n\nI build the parts of web apps that handle bookings, payments and stock. I also build the screens people use. During my internship at ${job.company}, I worked on client websites and a booking engine.`,
    suggestions: ["My journey", "Explain your work simply", "Why hire you?", "Work experience"],
  },
  {
    question: "Explain your work simply",
    match: /explain your work|plain english|simple (words|terms|explanation)|non technical|not technical|what does a backend|what is backend|like im five|explain simply/,
    response: `Imagine two people choosing the last seat at a cinema. The screen shows both of them a seat, but only one should be able to book it.\n\nI build the software behind that decision. In **CineBook**, I give one customer a temporary hold and use the database to prevent a second booking for the same seat.`,
    suggestions: ["CineBook", "What is full stack?", "More projects"],
  },
  {
    question: "Career goals",
    match: /what (job|role|position)|looking for|open to|job search|preferred role|seeking|ideal role|career goal|career path|what kind of (role|work)|job interests|career objective/,
    response: `I’m open to **Software Engineer** and **Full-Stack Developer** roles. I’m especially interested in backend work with Java, Spring Boot and relational databases.\n\nIf your team works across the stack, I also build interfaces with React and Next.js.`,
    suggestions: ["Why hire you?", "Résumé", "Contact"],
  },
  {
    question: "Why hire you?",
    match: /why.*(hire|choose|consider|pick)|good fit|stand out|sets you apart|bring to (our|the)|your value|sell yourself|im a recruiter|i am a recruiter/,
    response: `I can take a feature from the interface through to the database. During my internship I connected a booking interface to ASP.NET Core APIs.\n\nI also work on what happens when things go wrong. **CineBook** handles two customers trying to book the same seat. My **POS System** keeps checkout and inventory changes together so a sale can’t be half recorded.`,
    suggestions: ["Work experience", "How do you test?", "Résumé"],
  },
  {
    question: "Strengths",
    match: /strength|good at|best at|soft skills|personality|describe yourself|work style|as a person|what are you like/,
    response: `I’d describe myself as analytical, resilient and collaborative. One way I approach a problem is to ask what happens if two people change the same thing at once.\n\nIn **ConstructFlow**, I used version checks so an approval based on an older version can’t silently overwrite a newer change.`,
    suggestions: ["Teamwork", "ConstructFlow", "Technical skills"],
  },
  {
    question: "My interests",
    match: /what interests|your interests|passion|curious|fintech|financial technology|what drives|why backend|why software|motivat/,
    response: `I’m especially interested in backend development, data and financial technology. One problem that brings those interests together is keeping records accurate when a payment notification arrives twice.\n\nIn CineBook, I verify Stripe notifications and make repeated deliveries safe to process.`,
    suggestions: ["CineBook payments", "Backend skills", "Career goals"],
  },
  {
    question: "Teamwork",
    match: /teamwork|team player|work in a team|collaborat|working with others|team experience/,
    response: `At ${job.company}, I contributed to client sites, a Next.js and Supabase platform, an AI chatbot and a blog CMS. My work included connecting interfaces to APIs and testing and debugging applications.\n\nOutside that internship, I’ve worked with IEEE WIE and SEDS and captained my school’s under-19 cricket team.`,
    suggestions: ["Internship", "Leadership", "Cricket"],
  },
  {
    question: "Industry experience",
    match: /how long.*(intern|work|industry)|how (many years|much experience)|years of experience|professional experience|industry experience|commercial experience|experience level|fresher|seniority/,
    response: `My listed industry experience is **${job.duration}** as a ${job.role} at ${job.company} (${job.period}).\n\nI worked on car rental websites, a booking engine and API integrations. You can also explore my own projects separately.`,
    suggestions: ["Internship", "Featured projects", "Résumé"],
  },
  {
    question: "Internship duties",
    match: /internship.*(build|built|contribut|responsibil|do there|tasks|role)|what did you do at|day to day|internship duties|client work|real world experience/,
    response: `I developed and customized car rental websites using WordPress, Next.js, React and Tailwind CSS. That included reusable components, API integration, search optimization and deployment.\n\nI also built a booking engine and connected its frontend to ASP.NET Core APIs.`,
    suggestions: ["Internship AI work", "Internship stack", "Work experience"],
  },
  {
    question: "Internship stack",
    match: /internship stack|tools.*internship|technologies.*internship|internship technologies|internship tools/,
    response: `At ${job.company}, I worked with ${job.tags.join(", ")}.\n\nI also assisted with PHP CRM API integration and tested and debugged applications.`,
    suggestions: ["Internship duties", "Full stack experience", "Skills"],
  },
  {
    question: "Internship AI work",
    match: /internship ai|ai.*(internship|airentosoft)|\brag\b|blog cms|gemini.*work/,
    response: `During my internship, I contributed to a chatbot that used retrieval-augmented generation with the Gemini API. That means it could retrieve relevant information before generating a reply.\n\nI also contributed to an AI-powered blog CMS using Next.js, Express.js and Firebase. This guide starts with my portfolio and can ask Gemini about unmatched questions.`,
    suggestions: ["AI projects", "How does this chat work?", "Internship"],
  },
  {
    question: "Student status",
    match: /what year|which year|still studying|are you a student|current studies|student status|final year|graduated|qualification/,
    response: `I’m a fourth-year undergraduate studying **${education[0].title}** at ${education[0].place}. My portfolio lists my studies as ongoing.`,
    suggestions: ["Education", "Work experience", "Certifications"],
  },
  {
    question: "School background",
    match: /high school|a levels|advanced level|what school|which school|school background/,
    response: `I completed the Physical Science stream of my G.C.E. Advanced Level studies at ${education[1].place} in 2021. I also captained the under-19 cricket team there.`,
    suggestions: ["Education", "Cricket", "Leadership"],
  },
  {
    question: "Community",
    match: /community|clubs|societies|student organizations|university activities|outside (of )?(work|coding|class)|volunteering/,
    response: `At university I’ve volunteered with the IEEE Student Branch, worked on the IEEE WIE web team and served on the PearlHack finance team. I’ve also been an assistant manager in the IT & Satellite Division of SEDS Sabaragamuwa.`,
    suggestions: ["Leadership", "Hackathons", "Education"],
  },
  {
    question: "Cricket",
    match: /cricket|sports|hobbies|free time/,
    response: `One part of my background outside software is cricket. I captained the under-19 team at J/Hartley College.`,
    suggestions: ["Leadership", "Education", "My interests"],
  },
  {
    question: "Hackathons",
    match: /hackathon|competitions|hackx|xtreme/,
    response: `I reached the semifinals of HackX 8.0 at the University of Kelaniya in 2023. In 2024 I participated in J’pura Xtreme at the University of Sri Jayewardenepura.`,
    suggestions: ["Achievements", "Leadership", "Featured projects"],
  },
  {
    question: "Availability",
    match: /start date|when can you start|notice period|available|availability|relocate|relocation|remote|on site|onsite|hybrid|freelanc|rates|how much do you charge|part time|full time|schedule.*(call|interview)|book a (call|meeting)|are you employed|current employer|currently working|current job/,
    response: `I’m based in **${profile.location}** and open to software engineering and full-stack opportunities. Please send me the role, work arrangement and timing so I can confirm what works for me.`,
    suggestions: ["Contact", "Résumé", "Work experience"],
  },
  {
    question: "Salary",
    match: /salary|compensation|gpa|graduation date|when.*graduate|date of birth|how old|married|weakness|references|testimonials|favorite|favourite|spoken languages|languages do you speak|languages can you speak|nationality|current project|currently building/,
    response: `I couldn’t find that detail in my public portfolio. You can contact me directly if it’s relevant to an opportunity.`,
    suggestions: ["Contact", "Résumé", "About me"],
  },
  {
    question: "Where should I start?",
    match: /where (do|should) i start|which project.*(first|recommend|look at)|recommend a project|show me your best|most impressive|proudest|best project|flagship|most challenging|hardest|biggest challenge|difficult problem/,
    response: `I’d start with **CineBook**. It’s easy to see the problem when two customers want the same seat, and you can watch a demo or inspect the code.\n\nFor a different angle, try **ConstructFlow** for team permissions or **AirportRide Lanka** for live trip tracking.`,
    suggestions: ["CineBook", "ConstructFlow", "AirportRide Lanka"],
  },
  {
    question: "Project overview",
    match: /what (have you|did you) (build|built|make|create)|what kind of projects|types of projects|project overview|project summary|walk me through your projects|what do you build/,
    response: `I build web apps for bookings, retail and team workflows. Three examples give you a quick picture.\n\n• **CineBook** lets customers reserve seats and receive digital tickets.\n• **POS System** connects a supermarket checkout to stock records.\n• **ConstructFlow** helps teams manage budgets, tasks and approvals.`,
    suggestions: ["All projects", "Live sites", "Demos"],
  },
  {
    question: "Yes please",
    match: /^yes( please)?$|^sure$|^go ahead$|^tell me more$|^more$|^continue$|^ok show me$|^lets go$/,
    response: `Here’s a quick tour. I’m a software engineer in ${profile.location} with a focus on backend development. I’ve built booking and inventory systems, and I completed an internship at ${job.company}.\n\nPick a topic below and I’ll give you a concrete example.`,
    suggestions: ["Why hire you?", "CineBook", "Internship"],
  },
  {
    question: "Nice to meet you",
    match: /nice to meet|nice meeting|pleasure to meet|good to meet/,
    response: `Nice to meet you too! Are you here to explore my work, review my background or get in touch?`,
    suggestions: ["Featured projects", "About me", "Contact"],
  },
  {
    question: "How does this chat work?",
    match: /how does this chat|how does this bot|are you real|are you chatgpt|what can i ask|what can you answer|how to use|who made this|is this ai|are you using gemini/,
    response: `This is an automated portfolio guide. I use first-person answers based on the information published here. I check local answers first. Unmatched questions and related project titles may be sent to Gemini. Please leave out private information.\n\nTry “Why hire you?” or “Show me Java projects”. After a list, you can say “the second one”.`,
    suggestions: ["About me", "Java projects", "Contact"],
  },
  {
    question: "Backend skills",
    match: /backend (experience|skills|work|development)|your backend|backend developer|server side/,
    response: `I mainly use Java and Spring Boot to build APIs, with MySQL or PostgreSQL for storage. I’ve also worked with ASP.NET Core APIs, Node.js, Express and PHP.\n\nIn CineBook, the backend decides whether a seat is still available and verifies payment updates.`,
    suggestions: ["Java projects", "CineBook", "Database experience"],
  },
  {
    question: "Frontend skills",
    match: /frontend (experience|skills|work|development)|your frontend|frontend developer|user interface|ui design/,
    response: `I build interfaces with React, Next.js and Tailwind CSS. During my internship I made reusable website components and connected a booking interface to ASP.NET Core APIs.\n\nMy projects include seat selection in CineBook and live maps in AirportRide Lanka.`,
    suggestions: ["React projects", "AirportRide Lanka", "Internship"],
  },
  {
    question: "What is full stack?",
    match: /what (is|does) fullstack|fullstack mean/,
    response: `Full stack means working on both what you see in a web app and the systems behind it. In CineBook I built the React interface for choosing seats and the Spring Boot backend that protects bookings and handles payments.`,
    suggestions: ["Full stack experience", "Full stack projects", "CineBook"],
  },
  {
    question: "How do you test?",
    match: /how do you test|testing (approach|experience|skills|tools)|quality assurance|integration tests|unit tests|end to end tests|test your|software quality/,
    response: `I use **JUnit 5** to check individual pieces of Java code, **Testcontainers** to test how services work together and **Playwright** to exercise browser flows.\n\nMy POS System uses JUnit 5. ConstructFlow includes Testcontainers and Playwright.`,
    suggestions: ["ConstructFlow", "POS System", "Skills"],
  },
  {
    question: "Database experience",
    match: /database (experience|skills|design)|which databases|what databases|how do you store|sql experience/,
    response: `I work mainly with MySQL and PostgreSQL. CineBook uses MySQL for bookings, and ConstructFlow uses PostgreSQL for project data. I use Flyway for database migrations in ConstructFlow and the POS System.\n\nI also use MongoDB in MERN projects.`,
    suggestions: ["MySQL projects", "PostgreSQL projects", "MERN projects"],
  },
  {
    question: "Security practices",
    match: /security practices|secure your|handle security|authentication|authorization|protect data|how do you secure/,
    response: `I use different controls for different risks. In ConstructFlow, six roles limit what users can do. In CineBook, I verify Stripe notifications before confirming payments. AirportRide Lanka uses Google sign-in for its admin panel.`,
    suggestions: ["ConstructFlow", "CineBook payments", "AirportRide Lanka"],
  },
  {
    question: "API experience",
    match: /api experience|restful|rest apis|api integration|integrate apis|third party/,
    response: `I work with REST APIs and have integrated a booking interface with ASP.NET Core APIs. I also helped connect a PHP CRM during my internship.\n\nMy projects use services such as Stripe for payments and Google Maps for locations.`,
    suggestions: ["Internship duties", "CineBook", "AirportRide Lanka"],
  },
  {
    question: "Programming languages",
    match: /programming languages|coding languages|what languages do you (use|code)|languages do you program/,
    response: `I use Java for Spring Boot services, JavaScript for React and Node.js applications, and PHP for web work. I also use SQL to work with relational data.`,
    suggestions: ["Java projects", "MERN projects", "Database experience"],
  },
  {
    question: "Java experience",
    match: /java experience|java skills|do you know java\b|spring boot experience|why java|how do you use java/,
    response: `I use Java and Spring Boot for backend services. My projects include seat booking in CineBook, checkout and inventory in POS System, approval workflows in ConstructFlow and workout tracking in FitGenius.`,
    suggestions: ["Java projects", "How do you test?", "Backend skills"],
  },
  {
    question: "AI experience",
    match: /ai experience|experience with ai|use ai|artificial intelligence|generative ai/,
    response: `I’ve integrated AI services into web apps. FitGenius uses Gemini for a virtual trainer, AI Career Coach generates application materials, and AI Chatbot generates text and images. I also contributed to a retrieval-based chatbot during my internship.`,
    suggestions: ["AI projects", "Internship AI work", "AI Career Coach"],
  },
  {
    question: "Live projects",
    match: /live projects|deployed projects|try.*online|working demos|live website|which.*live/,
    response: `You can try AirportRide Lanka for vehicle rentals and transfers, or AI Chatbot for text and image generation. Choose a project below to open its live link.`,
    suggestions: ["AirportRide Lanka", "AI Chatbot", "Demos"],
  },
  {
    question: "Source code",
    match: /source code|repositories|open source|where.*code|github projects/,
    response: `I’ve linked source code on the projects where a repository is listed. Choose a project to see its links, or open my GitHub profile to browse repositories.`,
    suggestions: ["GitHub", "CineBook", "ConstructFlow"],
  },
]

// Project-specific replies are also available after selecting a project from a list.
export const projectQuestions = {
  "CineBook": [
    {
      question: "How do seat holds work?",
      match: /seat|concurren|double book|locking|same time|race condition/,
      response: "I hold a seat for **10 minutes** while the customer checks out. A database lock makes competing requests wait, and a uniqueness rule prevents duplicate bookings. That protects the seat even when two customers click at almost the same instant.",
    },
    {
      question: "How do payments work?",
      match: /payment|stripe|webhook|idempoten|charge/,
      response: "I use Stripe Checkout. When Stripe sends a payment update, I verify the notification before confirming payment. Processing the same notification twice has the same effect as processing it once.",
    },
    {
      question: "How do tickets work?",
      match: /ticket|qr|refund|promo|check in/,
      response: "Customers can use promo codes at checkout. I send the ticket as a PDF by email, with a QR code for check-in. Customers can also request refunds themselves.",
    },
  ],
  "POS System": [
    {
      question: "How do you track stock?",
      match: /stock|inventory|expir|ledger|cost/,
      response: "I record stock changes in a locked inventory ledger. The system uses batches that expire first before later ones and calculates cost using a moving average.",
    },
    {
      question: "How does checkout work?",
      match: /checkout|transaction|payments?|sale|duplicate/,
      response: "I designed checkout so the sale and stock deduction succeed together or fail together. A repeated checkout request won’t record a second sale. I also use manager approval tokens for actions that need authorization.",
    },
    {
      question: "What can cashiers do?",
      match: /cashier|shift|barcode|reports|return|drawer/,
      response: "Cashiers can scan barcodes with a camera, split payments and process returns. At the end of a shift, they can check the cash drawer against recorded sales. The back office also supports purchasing, stock counts and CSV reports.",
    },
  ],
  "ConstructFlow": [
    {
      question: "How do approvals work?",
      match: /approval|audit|concurren|locking|conflict/,
      response: "I use optimistic locking for approvals. If someone changes a record while another person is reviewing it, the older version can’t silently replace the newer one. I save the audit record in the same transaction as the change.",
    },
    {
      question: "How do permissions work?",
      match: /security|roles?|permission|jwt|access|auth/,
      response: "I use six roles to control what people can do. Users authenticate with JWTs, and I rotate refresh tokens when sessions are renewed.",
    },
    {
      question: "What can teams manage?",
      match: /team|manage|budget|documents|risks/,
      response: "Teams can organize tasks and budgets, review expenses, track purchase orders and inventory, and keep document versions. They can also record risks and safety incidents.",
    },
  ],
  "AirportRide Lanka": [
    {
      question: "How does live tracking work?",
      match: /tracking|track|gps|real time|server sent|replay|route/,
      response: "Drivers send GPS updates, and riders receive the latest location through Server-Sent Events. That lets the map update during a trip. I keep each trip’s GPS trail for 90 days so admins can replay the route.",
    },
    {
      question: "Which languages are supported?",
      match: /language|sinhala|tamil|english|translation/,
      response: "I built the rental and transfer site in English, Sinhala and Tamil. Travellers can use place autocomplete to enter locations.",
    },
    {
      question: "How are listings verified?",
      match: /verification|verified|owner|sign in|admin/,
      response: "I use NIC verification for vehicle owner listings. The admin panel uses Google sign-in.",
    },
  ],
  "FitGenius": [
    {
      question: "How does the trainer work?",
      match: /trainer|tips|chat|gemini|ai features/,
      response: "I integrated Gemini to provide fitness tips and motivation through a chat-based virtual trainer. The tracker also lets people record workouts and goals.",
    },
    {
      question: "How is progress shown?",
      match: /progress|dashboard|chart|workout/,
      response: "I use Recharts dashboards to show progress toward fitness goals. People can log workouts and track their goals over time.",
    },
  ],
  "VARA Fashion": [
    {
      question: "What can shoppers do?",
      match: /shopping|shoppers|cart|receipt|store/,
      response: "I built login, a product catalog, a shopping cart and PDF receipts. The store also includes a chatbot and an admin dashboard with analytics.",
    },
    {
      question: "How is the store structured?",
      match: /mvc|structure|architect|auth|role/,
      response: "I organized the MERN application using the model-view-controller pattern. I use JWTs for authentication and roles to distinguish customer access from admin access.",
    },
  ],
  "AI Career Coach": [
    {
      question: "How does interview prep work?",
      match: /interview|resume|letter|generate/,
      response: "I built the coach to generate résumés, cover letters and mock interview questions. It gives someone preparing an application a place to draft documents and practice answering questions.",
    },
    {
      question: "What is automated?",
      match: /automated|automation|reminder|n8n/,
      response: "I use n8n to automate reminders. The app also uses Clerk for sign-in and Prisma for database access.",
    },
  ],
  "AI Chatbot": [
    {
      question: "What can it generate?",
      match: /generate|images?|text|openai/,
      response: "I built a MERN chatbot that generates text and images with the OpenAI API. It’s a separate project from this portfolio guide, which checks local answers before asking Gemini.",
    },
    {
      question: "How do users sign in?",
      match: /login|sign in|auth|stripe|payment/,
      response: "I use JWTs for authentication and integrated Stripe for payments. The live app and source code are linked below.",
    },
  ],
  "Nellai Styles": [
    {
      question: "What did you customize?",
      match: /custom|branding|layout|mobile|design/,
      response: "I customized the branding and product layouts, using Elementor to design the pages for small screens first.",
    },
    {
      question: "What powers the store?",
      match: /what powers|ecommerce|store|wordpress/,
      response: "I built the store with WordPress and WooCommerce. Elementor handles page design, and PHP is part of the stack.",
    },
  ],
}

function visitorAnswer(q) {
  const topic = visitorQuestions.find(t => clean(t.question) === q) ||
    visitorQuestions.find(t => t.match.test(q))
  if (!topic) return
  if (topic.question === "Availability") {
    return { ...contact("contact"), text: topic.response, suggestions: ["Résumé", "Work experience"] }
  }
  return reply(topic.response, topic.suggestions)
}

const aliases = {
  CineBook: ["cine book", "movie booking", "cinema"],
  "POS System": ["pos", "supermarket", "point of sale"],
  ConstructFlow: ["construct flow", "construction"],
  "AirportRide Lanka": ["airportride", "airport ride", "airport transfer"],
  FitGenius: ["fit genius", "fitness tracker"],
  "VARA Fashion": ["vara"],
  "AI Career Coach": ["career coach"],
  "Nellai Styles": ["nellai", "woocommerce"],
}
const namedProjects = q => projects.filter(p =>
  [p.title, ...(aliases[p.title] || [])].some(t => contains(q, t)))

function projectTopic(project, q) {
  const topics = projectQuestions[project.title] || []
  return topics.find(t => clean(t.question) === q) || topics.find(t => t.match.test(q))
}

function detail(p, q) {
  const links = [["GitHub", p.github], ["Watch demo", p.demo], ["Live site", p.live]].filter(([, url]) => url)
  const topics = projectQuestions[p.title] || []
  const topic = projectTopic(p, q)
  const suggestions = topics.filter(t => t !== topic).map(t => t.question)
  suggestions.push("More projects")
  const stack = "**Stack**  " + p.tech.join(", ")
  let body = [p.description, p.highlight, stack].filter(Boolean).join("\n\n")
  if (topic && !/\b(demo|video|github|repo|source|link)\b/.test(q)) body = topic.response
  else if (/\b(stack|technologies|tech|frameworks|languages)\b/.test(q)) body = stack
  else if (/\b(demo|video|live|github|repo|source|link)\b/.test(q)) {
    const missing = (/demo|video/.test(q) && !p.demo) || (/github|repo|source/.test(q) && !p.github) || (/live/.test(q) && !p.live)
    body = missing ? "That link isn’t listed. Here’s what’s available." : "Here’s where you can explore it."
  }
  return reply("**" + p.title + "** · " + p.subtitle + "\n\n" + body,
    suggestions, links, p)
}

function listing(list, label = "") {
  if (!list.length) return reply("I couldn’t find a matching project in this portfolio.", start)
  if (list.length === 1) return detail(list[0], "")
  return reply("Here are " + list.length + " " + label + "projects you can explore.\n\n" +
    bullets(list.map(p => "**" + p.title + "** — " + p.subtitle)),
    list.map(p => p.title), [], list)
}

function smallTalk(q) {
  if (/^(hi+|hey+|hello+|helo|hai|yo|hiya|good (morning|afternoon|evening)|vanakkam|ayubowan)( there| bot| friend| bro)?$/.test(q))
    return reply("Hi! How are you? I can show you what I’ve built or walk you through my experience.", start)
  if (/^(how (are|r) you( doing| today)?|hows it going|whats up)$/.test(q))
    return reply("I’m doing well, thanks for asking! How’s your day going?", start)
  if (/^(im |i am |very |pretty )?(good|great|fine|doing well|awesome|well|cool|nice|happy)( thanks)?$/.test(q))
    return reply("Glad to hear it! Want a quick tour of my portfolio?", ["About " + name, "Featured projects"])
  if (/^(bad|not good|not great|im sad|rough day)$/.test(q))
    return reply("Sorry it’s been a tough day. We can keep it simple if you like.", start)
  if (/^(thanks|thank you|thx|ty|thank u|ok|okay)\b/.test(q) && q.split(" ").length <= 3)
    return reply("You’re welcome! Anything else you’d like to explore?", start)
  if (/^(bye|goodbye|see you|good night)\b/.test(q)) return reply("Thanks for visiting. Have a great day!")
}

function help(q) {
  if (/what can you do|are you (a |an )?(bot|ai|human)|how do you work|privacy|^help$/.test(q))
    return reply("I’m " + name + "’s portfolio guide. I check local answers first. Unmatched questions and related project titles may go to Gemini. Try asking about a project, then ask for its stack or demo.", start)
}

function contact(q) {
  if (/\b(cv|resume|curriculum vitae)\b/.test(q))
    return reply("Here’s my résumé as a PDF.", ["Contact", "Experience"], [["Open résumé", cv]])
  const networks = ["GitHub", "LinkedIn", "HackerRank", "Medium"]
  const requested = networks.filter(label => contains(q, label))
  if (requested.length || /\bsocials?\b/.test(q))
    return reply("You can find me here.", ["Contact", "Résumé"],
      (requested.length ? requested : networks).map(label => [label, profile.socials[label.toLowerCase()]]))
  if (/\b(contact|reach|phone|mobile|call|number|gmail|e ?mail|mail|whats ?app|connect|message|hire|hiring|available|availability|opportunities|freelance)\b/.test(q))
    return {
      ...reply("You can email me, call me or send me a message on WhatsApp. I’d love to hear from you!", ["Social profiles", "Résumé", "Work experience"]),
      contact: { email: profile.email, phone: profile.phone, whatsapp: profile.socials.whatsapp },
    }
}

function work(q) {
  if (/fullstack/.test(q) && /experience|background|work|developer/.test(q))
    return reply("I build React and Next.js interfaces with Java/Spring Boot and MERN backends. During my internship at " + job.company + ", I built a booking engine and connected its frontend to ASP.NET Core APIs.\n\nFor CineBook, I combined React, Spring Boot, MySQL and Stripe.", ["CineBook", "Full Stack projects", "Internship"])
  if (/\b(experience|internship|intern|airentosoft|company|employment|employer|career|worked|work history|work)\b/.test(q))
    return reply(experience.map(j => "**" + j.role + "** at " + j.company + "\n" + j.period + " · " + j.duration +
      "\n\n" + bullets(j.points)).join("\n\n"), ["Full Stack projects", "Education", "Resume"])
}

function background(q) {
  if (/education|university|college|school|degree|study|studying|studies|academic|sabaragamuwa|hartley|undergraduate/.test(q))
    return reply(education.map(e => "**" + e.title + "**\n" + e.place + " · " + e.period).join("\n\n"), ["Certifications", "Achievements"])
  if (/location|based|where.*(from|live|located)|country|colombo/.test(q))
    return reply("I’m based in **" + profile.location + "**.", ["Contact", "Education"])
}

function highlights(q) {
  if (/certif|credential|badge|coursera|udemy/.test(q)) {
    const filtered = certifications.filter(c => clean(c.name + " " + c.issuer).split(" ")
      .some(word => word.length > 2 && !["and", "the", "with", "for"].includes(word) && contains(q, word)))
    const list = filtered.length ? filtered : certifications
    return reply("Select a credential to view it on the issuer’s site.", ["Education", "Skills"],
      list.map(c => [c.name + " · " + c.issuer, c.url]))
  }
  if (/achievement|award|hackathon|hackx|xtreme/.test(q)) return reply(bullets(achievements), ["Leadership", "Certifications"])
  if (/leader|volunteer|ieee|cricket|seds|pearlhack|extracurricular/.test(q)) return reply(bullets(leadership), ["Achievements"])
}

function expertise(q) {
  const group = skills.find(g => clean(g.group).split(" ").some(w => contains(q, w) || contains(q, w.replace(/s$/, ""))))
  if (group) return reply("**" + group.group + "**\n" + group.items.join(", "), ["Skills", "Projects"])
  if (/practices|principles|architecture|patterns|oop|agile|system design/.test(q))
    return reply("**Engineering practices**\n" + practices.join(", "), ["ConstructFlow", "POS System"])
  if (/skills?|stack|technologies|programming languages|frameworks|tools|expertise/.test(q))
    return reply(skills.map(g => "**" + g.group + "**\n" + g.items.join(", ")).join("\n\n"), ["Engineering practices", "Featured projects"])
}

function technology(q) {
  const category = categories.slice(1).find(c => contains(q, c))
  if (category) return listing(byCategory(category), category + " ")
  const tech = [...new Set(projects.flatMap(p => p.tech))].sort((a,b) => b.length - a.length)
    .find(t => contains(q, t.replace(/ \d+$/, "")))
  if (tech) return listing(projects.filter(p => p.tech.includes(tech)), tech + " ")
  const skill = skills.flatMap(g => g.items).find(t => contains(q, t))
  if (skill) return reply("I use **" + skill + "**.", ["Skills", "Experience"])
}

function compare(list) {
  const common = list[0].tech.filter(t => list.every(p => p.tech.includes(t)))
  return reply(list.map(p => "**" + p.title + "** · " + p.subtitle + "\n" + (p.highlight || p.description) +
    "\n" + p.tech.join(", ")).join("\n\n") + (common.length ? "\n\n**Shared tools**  " + common.join(", ") : ""),
    list.map(p => p.title), [], list)
}

function followUp(q, context) {
  if (Array.isArray(context)) {
    if (/\b(last one|last project)\b/.test(q)) return detail(context[context.length - 1], q)
    if (/\b(which|any|ones|those)\b/.test(q)) {
      if (/\b(live|deployed)\b/.test(q)) return listing(context.filter(p => p.live))
      if (/\b(demos?|videos?)\b/.test(q)) return listing(context.filter(p => p.demo))
      if (/\b(github|repos?|source)\b/.test(q)) return listing(context.filter(p => p.github))
    }
    const index = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"]
      .findIndex((word, i) => contains(q, word) || q === String(i + 1))
    if (context[index]) return detail(context[index], q)
    if (/compare|difference/.test(q)) {
      if (context.length > 2) {
        return reply("Which two projects should I compare? Try “Compare " +
          context[0].title + " and " + context[1].title + "”.", [], [], context)
      }
      return compare(context)
    }
  } else if (context && (projectTopic(context, q) ||
    /\b(its|this project|that one|demo|video|repo|source|github|stack|technologies|features|show more|tell me more|link|live site|is it live|how does it work)\b/.test(q))) {
    return detail(context, q)
  }
}

function overview(q) {
  if (/how many projects|stats|statistics|numbers/.test(q))
    return reply(bullets(stats.map(s => s.value + " · " + s.label)) + "\n\n" + projects.length + " projects are listed here.", ["Projects"])
  if (/^about$|introduce|who is|whos|profile|bio\b|summary|about (you|yourself|him)$|kugavarathan|strength|interest|why.*hire|background|role/.test(q))
    return reply("**" + profile.name + "** · " + profile.role + "\n" + profile.location +
      "\n\n" + [profile.tagline, ...profile.summary].join("\n\n"), start)
}

function feature(q) {
  const terms = q.split(" ").filter(w => w.length >= 5 &&
    !/^(which|where|about|projects?|portfolio|experience|using|built|their|there|these|those|works|would|could|please|skills|other|software|developer|engineering|technologies)$/.test(w))
  const matches = projects.filter(p => terms.some(t => contains(clean([p.subtitle, p.description, p.highlight].join(" ")), t)))
  if (matches.length) return listing(matches)
}

function normalizeQuestion(input) {
  const q = clean(input)
    .replace(/\b(ur|yur)\b/g, "your")
    .replace(/\bu\b/g, "you")
    .replace(/\b(projets|projetcs|porjects|projecs)\b/g, "projects")
    .replace(/\b(experiance|experince|expereince)\b/g, "experience")
    .replace(/\b(skil|skils)\b/g, "skills")
    .replace(/\b(eduaction|eduction)\b/g, "education")
    .replace(/\b(linkdin|linked in)\b/g, "linkedin")
    .replace(/\bgit hub\b/g, "github")
    .replace(/\bpl[sz]\b/g, "please")
  return q.replace(/^(hi+|hello+|hey+|please|thanks|thank you) (?=what|where|when|who|why|how|can|show|tell|give|do|are|i |is )/, "")
}

function clarify(q) {
  if (/^(no|no thanks|not now|maybe later)$/.test(q))
    return reply("No problem. Thanks for stopping by!")
  if (/^(wow|amazing|impressive|well done|great work|love it|awesome work)$/.test(q))
    return reply("Thank you! Would you like to see a working app or look through the code?", ["Live projects", "Source code"])
  if (/^(good|great|im good|im fine|fine|i am fine) (and you|what about you|how about you)$/.test(q))
    return reply("I’m doing well too, thanks! Would you like a quick introduction?", start)
  if (/^(sorry|i dont understand|confused|what do you mean|simpler please)$/.test(q))
    return visitorAnswer("explain your work simply")
  if (/^(hi+|hey+|hello+) (kugavarathan|sir|everyone|there friend)$/.test(q))
    return smallTalk("hi")
  if (/^(projects?|show me projects|portfolio|all projects|more projects)$/.test(q))
    return listing(projects)
  if (/^(do you have )?(a )?(website|portfolio website)$/.test(q))
    return reply("You’re on my portfolio now. You can explore my work here or open a live project.", ["Project overview", "Live projects", "Contact"])
}

function unmatched() {
  return {
    ...reply("I couldn’t find a direct answer in my portfolio. Try a project or contact me for more detail.", ["Featured projects", "Skills", "Contact"]),
    needsGemini: true,
  }
}

export function answer(input, context = null) {
  const q = normalizeQuestion(input)
  // Avoid generic project descriptions when the visitor asks for a new synthesis.
  if (/\b(trade offs?|tradeoffs?|transferable|job description|business impact|hypothetical|adapt|redesign|prioriti[sz]e|pitch yourself|case study|how would|what would|could you apply|relevant to|fit for)\b/.test(q))
    return unmatched()
  const named = namedProjects(q)
  if (named.length > 1) return compare(named)
  if (named.length === 1) return detail(named[0], q)
  const direct = clarify(q) || smallTalk(q) || help(q)
  if (direct) return direct
  if (/how many projects/.test(q)) return overview(q)
  if (/\b(certifications?|credentials?|certificates?)\b/.test(q)) return highlights(q)
  if (/\b(contact|email|phone|whatsapp|cv|resume|your github|your linkedin)\b/.test(q))
    return contact(q)
  // A new topic takes precedence over words like "stack" from a previous turn.
  if (/\b(fullstack|internship|education|experience|skills|career|your background|your roles?|looking for|open to|hire|personal|your stack|your tech stack)\b/.test(q)) {
    const personal = visitorAnswer(q) || background(q) || work(q)
    if (personal) return personal
    if (/\b(your stack|your tech stack|skills)\b/.test(q)) return expertise(q)
  }
  const follow = followUp(q, context)
  if (follow) return follow
  const topic = visitorAnswer(q) || highlights(q) || background(q)
  if (topic) return topic
  if (/\b(featured|best|top)\b/.test(q)) return listing(projects.filter(p => p.featured), "featured ")
  if (/\b(demos?|videos?|live sites?)\b/.test(q)) return listing(projects.filter(p => /live/.test(q) ? p.live : p.demo))
  if (/\bprojects?\b/.test(q) && !/experience/.test(q)) {
    const match = technology(q) || feature(q)
    if (match) return match
    if (!q.replace(/\b(what|which|are|the|all|of|your|his|projects?|tell|about|me|show|list|have|you|he|has|built|done|worked|on|more|can|please|some|do|did)\b/g, "").trim())
      return listing(projects)
  }
  const info = contact(q) || work(q) || technology(q) || expertise(q) || feature(q) || overview(q)
  if (info) return info
  if (/^(show |list |show me |what are |tell me about )?(all |more |your |his |the )*(projects?|portfolio|what have you built)$/.test(q))
    return listing(projects)
  return unmatched()
}
