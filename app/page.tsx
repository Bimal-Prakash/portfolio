"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  Asterisk,
  Check,
  Copy,
  Mail,
  Phone,
  Plus,
  X,
} from "lucide-react";

/* ═══════════════ RESUME DATA ═══════════════ */

const CONTACT = {
  email: "bimalpb123@gmail.com",
  phone: "+91 8848850327",
  phoneHref: "tel:+918848850327",
  gmailHref:
    "https://mail.google.com/mail/?view=cm&fs=1&to=bimalpb123@gmail.com",
  linkedin: "https://www.linkedin.com/in/bimalpb/",
  github: "https://github.com/Bimal-Prakash",
  resume: "/Bimal-Resume.pdf",
  location: "Mangaluru, India",
};

const STACK_MARQUEE = [
  "LangGraph",
  "Gemini API",
  "Groq",
  "Ollama",
  "FastAPI",
  "Next.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "ChromaDB",
  "Supabase",
  "LiveKit",
  "PySide6",
  "React Native",
];

interface Project {
  num: string;
  title: string;
  tag: string;
  shortRole: string;
  previewLine: string;
  note?: string;
  statusLabel?: string;
  stack: string[];
  bullets: string[];
  arch: { label: string; highlight?: boolean }[];
  href?: string;
}

const PROJECTS: Project[] = [
  {
    num: "001",
    title: "RagObot",
    tag: "RAG & Eval",
    shortRole: "/AI Agent",
    previewLine: "Dual-LLM grounded document Q&A with failure testing",
    stack: ["Python", "LangGraph", "FastAPI", "ChromaDB", "React"],
    bullets: [
      "Built a document Q&A system that queries 2 LLMs in parallel, verifies answers against uploaded files, and declines when evidence is missing.",
      "Wrote test cases across 5 failure modes: hallucinations, prompt injection, conflicting sources, empty retrieval, and model failures.",
    ],
    arch: [
      { label: "Docs → ChromaDB" },
      { label: "2× Parallel LLMs", highlight: true },
      { label: "Grounding Check" },
      { label: "Answer or Decline" },
    ],
    href: "https://github.com/Bimal-Prakash/RagObot",
  },
  {
    num: "002",
    title: "Jarvis",
    tag: "Local Voice Agent",
    shortRole: "/Desktop AI",
    previewLine: "Privacy-first Windows assistant powered by Ollama",
    stack: ["Python", "FastAPI", "Ollama", "ChromaDB", "SQLite"],
    bullets: [
      "Built a voice-controlled Windows agent on a local LLM, structured into 4 core classes (speech, memory, routing, tools) for apps, files, and settings.",
      "Added confirmation gates before sensitive actions and redaction for 3 PII types (passwords, card numbers, phone numbers) in logs and memory.",
    ],
    arch: [
      { label: "Voice → Router" },
      { label: "Ollama + 4 Modules", highlight: true },
      { label: "Confirm Gate" },
      { label: "3× PII Redaction" },
    ],
    href: "https://github.com/Bimal-Prakash/assistant",
  },
  {
    num: "003",
    title: "IsleGlass",
    tag: "Windows Utility",
    shortRole: "/Desktop App",
    previewLine: "Dynamic Island for Windows 10/11 with PySide6 & Win32/WinRT",
    note: "Built with a friend · Formerly LiquidIsland",
    stack: ["Python", "PySide6", "WinRT / Win32", "PyInstaller", "GitHub Actions"],
    bullets: [
      "Built a Dynamic Island for Windows 10/11 as a 36px hover-expandable pill with 10 modules — live media & synced lyrics, IsleDrop file tray with native Windows Share, volume/brightness, Wi-Fi/Bluetooth, focus timer, and Energy Saver.",
      "Added Liquid Glass & OLED Black themes, Mac Notch merge, multi-monitor support, 3 headless unit-test suites, and automated GitHub Actions CI building signed-hash Windows executables.",
    ],
    arch: [
      { label: "Win32 / WinRT APIs" },
      { label: "10 Modular Panels", highlight: true },
      { label: "PySide6 Glass UI" },
      { label: "CI + .exe Release" },
    ],
    href: "https://github.com/Bimal-Prakash/liquidisland",
  },
  {
    num: "004",
    title: "AI Video Interviewer",
    tag: "Voice AI",
    shortRole: "/Interview Bot",
    previewLine: "Resilient real-time voice interviews with safety evals",
    note: "Built with a teammate · Private repository",
    statusLabel: "Private Repo",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "LiveKit"],
    bullets: [
      "Hardened a voice interviewing agent against failed requests to prevent transcript loss, matching late or follow-up answers back to the right question.",
      "Wrote 3 safety eval checks: quotes only candidate speech, locks score weights, and ignores prompt instructions hidden in answers.",
    ],
    arch: [
      { label: "LiveKit Voice Stream" },
      { label: "Transcript Recovery" },
      { label: "3× Safety Evals", highlight: true },
      { label: "PostgreSQL Score" },
    ],
  },
  {
    num: "005",
    title: "Huda Al-Manasik",
    tag: "Mobile AI",
    shortRole: "/React Native",
    previewLine: "AI chatbot, offline translation & camera OCR",
    note: "Freelance project",
    statusLabel: "Freelance",
    stack: ["React Native", "TypeScript", "ML Kit", "Gemini"],
    bullets: [
      "Built a mobile companion app for Hajj and Umrah pilgrims combining 3 AI flows: a Gemini chatbot, offline translation, and camera text OCR.",
      "Designed offline-first translation and on-device camera text capture with ML Kit so pilgrims can use core tools without reliable mobile data.",
    ],
    arch: [
      { label: "Camera / Text Input" },
      { label: "ML Kit Offline OCR", highlight: true },
      { label: "Gemini AI Assistant" },
      { label: "Multilingual Output" },
    ],
  },
];

const PROCESS_STEPS = [
  {
    idx: "01",
    title: "Scope & Guardrails",
    desc: "Map out tool contracts, grounding rules, and real-world failure modes before writing the first prompt.",
  },
  {
    idx: "02",
    title: "Build the Agent",
    desc: "Wire LangGraph workflows, local Ollama or Gemini/Groq APIs, vector memory, and real-time voice pipelines.",
  },
  {
    idx: "03",
    title: "Test & Red-Team",
    desc: "Run automated checks for hallucinations, prompt injection, conflicting sources, and missing evidence.",
  },
  {
    idx: "04",
    title: "Ship Full-Stack",
    desc: "Integrate cleanly into Next.js, React, FastAPI, or React Native backends with CI and automated tests.",
  },
];

const EXPERIENCE = [
  {
    company: "Shiktra Technologies",
    role: "Full Stack Developer",
    date: "08/2026 — Present",
    location: "Mangaluru",
    points: [
      "Building features for a campus placement system in TypeScript and Next.js, working in a shared codebase.",
      "Built an email template editor with placeholders, scheduled sending, and message history for recruiters, plus offer workflows and three hiring reports with automated tests.",
      "Built initial versions of Python tools collecting tech jobs and coding questions, plus a course finder storing results from several learning sites in PostgreSQL.",
    ],
  },
  {
    company: "Shiktra Technologies",
    role: "AI Intern",
    date: "01/2026 — 08/2026",
    location: "Mangaluru",
    points: [
      "Built a code analyzer that runs and checks solutions across 5 languages (C, C++, Java, JavaScript, and Python), with LLM feedback on time and space complexity.",
      "Added IDE-style coding assistance and algorithm evaluation workflows to help learners review solution quality and performance.",
    ],
  },
  {
    company: "MindMatrix.io",
    role: "Android Developer Intern",
    date: "02/2026 — 05/2026",
    location: "Bengaluru · Remote",
    points: [
      "Built SmartTODO, a shared task app in Kotlin with Supabase (PostgreSQL), real-time sync, invite links, and daily reminders.",
      "Implemented deep-link task sharing and collaborative multi-user updates with automated reminder scheduling.",
    ],
    link: { label: "View SmartTODO", href: "https://smarttodo-self.vercel.app/" },
  },
];

const SKILL_COLUMNS = [
  {
    idx: "01",
    title: "AI Agents",
    items: [
      "LangGraph",
      "LLM APIs (Gemini, Groq)",
      "Ollama",
      "RAG & ChromaDB",
      "LiveKit",
      "Tool Calling",
      "Speech (STT / TTS)",
      "Agent Evaluation",
    ],
  },
  {
    idx: "02",
    title: "Web & Backend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "FastAPI",
      "Flask",
      "REST APIs",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    idx: "03",
    title: "Languages & Tools",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Kotlin",
      "SQL & OOP",
      "Git",
      "GitHub Actions (CI)",
      "Test Automation & Evals",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.E. (Artificial Intelligence & Data Science)",
    school: "Srinivas Institute of Technology",
    year: "2022 — 2026",
    city: "Mangaluru",
  },
  {
    degree: "12th (CBSE)",
    school: "Kendriya Vidyalaya No. 2",
    year: "2021 — 2022",
    city: "Kasaragod",
  },
  {
    degree: "10th (CBSE)",
    school: "Kendriya Vidyalaya No. 2",
    year: "2019 — 2020",
    city: "Kasaragod",
  },
];

const LANGUAGES = ["English", "Tamil", "Malayalam", "Hindi", "Kannada"];

const FAQS = [
  {
    q: "What kind of roles are you looking for?",
    a: "Applied AI Developer, LLM / AI Agent Engineer, and Full-Stack roles working with Python, TypeScript, Next.js, FastAPI, RAG, and voice agents.",
  },
  {
    q: "How do you test LLM agents for reliability?",
    a: "I write dedicated eval cases covering hallucinations, prompt injection, conflicting documents, empty retrieval results, transcript recovery, and sensitive-data redaction.",
  },
  {
    q: "Do you work with both local and cloud LLMs?",
    a: "Yes — I build privacy-first local agents with Ollama and ChromaDB as well as cloud workflows using Gemini, Groq, and LiveKit.",
  },
  {
    q: "Are you open to remote or relocating?",
    a: "Yes — based in Mangaluru, India and open to remote, hybrid, or relocating for the right Applied AI or full-stack role.",
  },
];

const PROMPT_CHIPS = [
  {
    id: "build",
    label: "Build?",
    answer:
      "LLM agents, grounded RAG Q&A, local voice assistants & failure evals.",
  },
  {
    id: "stack",
    label: "Stack?",
    answer:
      "Python, TypeScript, LangGraph, FastAPI, Next.js, Ollama & PostgreSQL.",
  },
  {
    id: "work",
    label: "Work?",
    answer:
      "Full Stack Dev @ Shiktra Technologies\nex-Android Intern @ MindMatrix.",
  },
  {
    id: "hire",
    label: "Hire?",
    answer: "Open to Applied AI & full-stack roles — bimalpb123@gmail.com",
  },
] as const;

/* ═══════════════ ANIMATION PRESETS ═══════════════ */

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
};

/* ═══════════════ COMPONENT ═══════════════ */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeChip, setActiveChip] = useState<string>("build");
  const [typedAnswer, setTypedAnswer] = useState<string>(PROMPT_CHIPS[0].answer);
  const [isTyping, setIsTyping] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formError, setFormError] = useState("");

  const heroRef = useRef<HTMLElement | null>(null);
  const typeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    return () => {
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    };
  }, []);

  const handleChipClick = (id: string) => {
    const chip = PROMPT_CHIPS.find((c) => c.id === id);
    if (!chip) return;
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    setActiveChip(id);
    setTypedAnswer("");
    setIsTyping(true);
    let idx = 0;
    typeTimerRef.current = setInterval(() => {
      idx += 2;
      if (idx >= chip.answer.length) {
        setTypedAnswer(chip.answer);
        setIsTyping(false);
        if (typeTimerRef.current) clearInterval(typeTimerRef.current);
      } else {
        setTypedAnswer(chip.answer.slice(0, idx));
      }
    }, 18);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setFormStatus("error");
      setFormError(
        "Email service is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.local or use the copy email button."
      );
      return;
    }

    setFormStatus("sending");
    setFormError("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Inquiry from ${formState.name}`,
          from_name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFormStatus("sent");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        setFormStatus("error");
        setFormError(data.message || "Could not send message. Please try again.");
      }
    } catch {
      setFormStatus("error");
      setFormError("Network error. Please try again or copy my email on the right.");
    }
  };

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div id="home">
      {/* ═══ STICKY GLOBAL NAV ═══ */}
      <header className={`site-nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="nav-brand">
          Bimal<sup>®</sup>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#work" className="nav-link">
            Work<span className="nav-link-count">(05)</span>
          </a>
          <a href="#experience" className="nav-link">
            Experience<span className="nav-link-count">(03)</span>
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
          <a
            href={CONTACT.resume}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
        </button>
      </header>

      {/* ═══ FULL-SCREEN DARK CURTAIN MENU ═══ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="curtain-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen navigation"
            initial={{ y: "-100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.9 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="curtain-top">
              <span className="nav-brand">
                Bimal<sup>®</sup>
              </span>
              <button
                type="button"
                className="curtain-close"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="curtain-body">
              <nav className="curtain-links">
                {menuItems.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="curtain-link"
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.1 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="curtain-link-plus">
                      <Plus size={28} strokeWidth={2.2} />
                    </span>
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="curtain-info"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 }}
              >
                <div>
                  <div className="curtain-info-label">Email</div>
                  <a
                    href={CONTACT.gmailHref}
                    target="_blank"
                    rel="noreferrer"
                    className="curtain-info-val"
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <div>
                  <div className="curtain-info-label">Phone</div>
                  <a href={CONTACT.phoneHref} className="curtain-info-val">
                    {CONTACT.phone}
                  </a>
                </div>
                <div>
                  <div className="curtain-info-label">Base</div>
                  <span className="curtain-info-val">{CONTACT.location}</span>
                </div>
                <div>
                  <div className="curtain-info-label">Socials</div>
                  <div className="curtain-socials">
                    <a
                      href={CONTACT.github}
                      target="_blank"
                      rel="noreferrer"
                      className="curtain-social-btn"
                    >
                      GitHub <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={CONTACT.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="curtain-social-btn"
                    >
                      LinkedIn <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={CONTACT.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="curtain-social-btn"
                    >
                      Resume <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="curtain-foot">
              <span>© {new Date().getFullYear()} Bimal P.B — Applied AI Developer</span>
              <span>Available for AI Agent &amp; Full-Stack roles</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ MAIN CONTENT ═══ */}
      <main>
      {/* ═══ HERO (ORANGE EDITORIAL) ═══ */}
      <section className="hero" ref={heroRef}>
        <div className="hero-grid-lines" aria-hidden="true">
          <div className="grid-v" style={{ left: "4%" }} />
          <div className="grid-v" style={{ left: "34.5%" }} />
          <div className="grid-v" style={{ left: "65.5%" }} />
          <div className="grid-v" style={{ left: "96%" }} />
          <div className="grid-h" style={{ top: "76px" }} />
          <div className="grid-h" style={{ top: "39.5%" }} />
          <div className="grid-h" style={{ top: "67%" }} />
          <span className="crosshair" style={{ left: "4%", top: "76px" }} />
          <span className="crosshair" style={{ left: "34.5%", top: "76px" }} />
          <span className="crosshair" style={{ left: "65.5%", top: "76px" }} />
          <span className="crosshair" style={{ left: "96%", top: "76px" }} />
          <span className="crosshair" style={{ left: "4%", top: "39.5%" }} />
          <span className="crosshair" style={{ left: "96%", top: "39.5%" }} />
          <span className="crosshair" style={{ left: "4%", top: "67%" }} />
          <span className="crosshair" style={{ left: "96%", top: "67%" }} />
        </div>

        <motion.div
          className="hero-ghost-word"
          aria-hidden="true"
          style={{ y: ghostY }}
        >
          BIMAL
        </motion.div>

        <div className="hero-portrait-outer">
          <motion.div
            className="hero-portrait-stage"
            style={{ y: portraitY }}
          >
            <div className="hero-portrait-inner">
              <Image
                src="/bimal-hero-shades.png"
                alt="Bimal P.B portrait"
                width={760}
                height={872}
                sizes="(max-width: 860px) 420px, 720px"
                priority
                fetchPriority="high"
                className="hero-portrait-img"
              />
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom-fade" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-mid-row">
            <motion.p
              className="hero-tagline"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              I build LLM agents and AI systems that are reliable, tested and
              impactful.
            </motion.p>

            {/* Interactive Mini AI Prompt Terminal */}
            <motion.div
              className="floating-project-card mini-terminal-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14 }}
              aria-label="Interactive AI prompt preview"
            >
              <div className="mt-screen">
                <div className="mt-bar">
                  <span className="mt-status">
                    <span className="mt-dot" />
                    bimal.ai
                  </span>
                  <span className="mt-state">
                    {isTyping ? "TYPING" : "READY"}
                  </span>
                </div>

                <div className="mt-output">
                  {typedAnswer.split("\n").map((line, i, arr) => (
                    <div key={i} className="mt-line">
                      <span className="mt-prompt-symbol">&gt;</span>
                      <span>
                        {line}
                        {i === arr.length - 1 && (
                          <span className="mt-cursor" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-chips">
                  {PROMPT_CHIPS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      className={`mt-chip ${
                        activeChip === chip.id ? "active" : ""
                      }`}
                      onClick={() => handleChipClick(chip.id)}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fp-meta">
                <span className="fp-meta-left">
                  <Asterisk size={12} strokeWidth={2.5} />
                  Ask Bimal
                </span>
                <span className="fp-meta-right">/AI Agent</span>
              </div>
            </motion.div>
          </div>

          <div className="hero-bottom-row">
            <div>
              <span className="hero-year">©2026</span>
              <h1 className="hero-name">BIMAL</h1>
            </div>

            <motion.a
              href="#contact"
              className="talk-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16 }}
            >
              <div className="talk-thumb">
                <Image
                  src="/bimal-hero-shades.png"
                  alt="Bimal thumbnail"
                  width={92}
                  height={102}
                  sizes="92px"
                />
              </div>
              <div className="talk-body">
                <div className="talk-top">
                  <span>Let&apos;s Talk</span>
                  <Asterisk size={16} strokeWidth={2} />
                </div>
                <div className="talk-bottom">
                  <div>
                    <div className="talk-name">Bimal P.B</div>
                    <div className="talk-role">Applied AI Developer</div>
                  </div>
                  <span className="talk-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={2.4} />
                  </span>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ═══ TECH MARQUEE STRIP ═══ */}
      <div className="brand-strip" aria-label="Core stack">
        <div className="brand-strip-label">Core AI &amp; Engineering Stack</div>
        <div className="marquee-track">
          {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, i) => (
            <span key={`${item}-${i}`} className="marquee-item">
              <Asterisk size={13} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ═══ IMPACT / ABOUT ═══ */}
      <section id="about" className="impact-section">
        <div className="container">
          <div className="impact-grid">
            <div>
              <div className="micro-label">
                <span className="micro-star">
                  <Asterisk size={14} strokeWidth={2.8} />
                </span>
                About Me
              </div>
              <div className="ai-stamp" aria-hidden="true">
                <svg
                  className="ai-stamp-ring"
                  viewBox="0 0 140 140"
                  width="124"
                  height="124"
                >
                  <defs>
                    <path
                      id="aiStampCircle"
                      d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <text
                    fill="#0d0d0d"
                    fontSize="10.2"
                    fontWeight="700"
                    letterSpacing="2.3"
                  >
                    <textPath href="#aiStampCircle">
                      APPLIED AI • LLM AGENTS • TESTED •
                    </textPath>
                  </text>
                </svg>
                <div className="ai-stamp-core">
                  <svg viewBox="0 0 36 36" width="30" height="30" fill="none">
                    <path
                      d="M18 3L21.5 14.5L33 18L21.5 21.5L18 33L14.5 21.5L3 18L14.5 14.5L18 3Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <motion.div {...reveal}>
              <h2 className="section-heading">
                MY IMPACT{" "}
                <span className="muted-word">THROUGH</span> APPLIED AI{" "}
                <span className="muted-word">&amp; TESTING.</span>
              </h2>
              <p className="impact-copy">
                AI and Data Science graduate who builds LLM agents and tests how
                they handle wrong answers, prompt injection, and model failures.
                About a year of full-stack and AI internship experience in
                TypeScript, JavaScript, and Python at Shiktra Technologies and
                MindMatrix — alongside independent projects across voice agents
                and grounded document Q&amp;A systems.
              </p>

              <div className="stats-strip">
                <div>
                  <div className="stat-value">05</div>
                  <div className="stat-label">Featured Projects</div>
                </div>
                <div>
                  <div className="stat-value">~1yr</div>
                  <div className="stat-label">Work Experience</div>
                </div>
                <div>
                  <div className="stat-value">05</div>
                  <div className="stat-label">Languages Spoken</div>
                </div>
                <div>
                  <div className="stat-value">2026</div>
                  <div className="stat-label">B.E. AI &amp; DS</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ STICKY STACKING PROJECTS ═══ */}
      <section id="work" className="stack-section">
        <div className="container">
          <motion.div className="stack-header" {...reveal}>
            <div>
              <div className="micro-label">
                <span className="micro-star">
                  <Asterisk size={14} strokeWidth={2.8} />
                </span>
                Selected Work
              </div>
              <h2 className="section-heading">
                MY <span className="muted-word">FEATURED</span> PROJECTS.
              </h2>
            </div>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              className="orange-arrow-btn"
            >
              All on GitHub <ArrowUpRight size={15} />
            </a>
          </motion.div>

          <div className="stack-list">
            {PROJECTS.map((project, index) => (
              <article
                key={project.num}
                className="stack-card"
                style={{ top: `${88 + index * 20}px`, zIndex: index + 1 }}
              >
                <div className="stack-num">{project.num}</div>

                <div>
                  <h3 className="stack-title">{project.title}</h3>
                  {project.note && (
                    <div className="stack-note">{project.note}</div>
                  )}
                  <ul className="stack-bullets">
                    {project.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="pill-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="pill-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="orange-arrow-btn"
                    >
                      View Project <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    project.statusLabel && (
                      <span className="status-pill-muted">
                        {project.statusLabel}
                      </span>
                    )
                  )}
                </div>

                <div className="stack-preview">
                  <div className="stack-preview-grid" />
                  <div className="stack-preview-inner">
                    <div className="arch-top-row">
                      <span className="fp-badge">{project.tag}</span>
                      <span className="arch-label">Architecture</span>
                    </div>

                    <div className="arch-flow" aria-label={`${project.title} architecture flow`}>
                      {project.arch.map((node, idx) => (
                        <div key={node.label} className="arch-step">
                          <div
                            className={`arch-node ${
                              node.highlight ? "is-accent" : ""
                            }`}
                          >
                            {node.label}
                          </div>
                          {idx < project.arch.length - 1 && (
                            <span className="arch-arrow" aria-hidden="true">
                              ↓
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="preview-cap">
                      <span>
                        <span className="preview-dot" />
                        {project.title}
                      </span>
                      <span>{project.shortRole}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROCESS ROW (4 DARK CARDS) ═══ */}
      <section id="process" className="process-section">
        <div className="container">
          <motion.div {...reveal}>
            <div className="micro-label">
              <span className="micro-star">
                <Asterisk size={14} strokeWidth={2.8} />
              </span>
              How I Build
            </div>
            <h2 className="section-heading">
              AGENT <span className="muted-word">ENGINEERING</span> PROCESS.
            </h2>
          </motion.div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.idx}
                className="process-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: i * 0.06 }}
              >
                <span className="process-idx">{step.idx}</span>
                <div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EXPERIENCE (DARK BAND) ═══ */}
      <section id="experience" className="exp-section">
        <div className="container">
          <motion.div {...reveal}>
            <div className="micro-label">
              <span className="micro-star">
                <Asterisk size={14} strokeWidth={2.8} />
              </span>
              Career Journey
            </div>
            <h2 className="section-heading">
              WORK <span className="muted-word">EXPERIENCE.</span>
            </h2>
          </motion.div>

          <div className="exp-grid">
            {EXPERIENCE.map((job, i) => (
              <motion.article
                key={`${job.company}-${job.role}`}
                className="exp-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <div>
                  <div className="exp-date">{job.date}</div>
                  <div className="exp-loc">{job.location}</div>
                </div>
                <div>
                  <h3 className="exp-role">{job.role}</h3>
                  <div className="exp-company">{job.company}</div>
                  <ul className="exp-bullets">
                    {job.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                  {job.link && (
                    <div style={{ marginTop: 18 }}>
                      <a
                        href={job.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="orange-arrow-btn invert"
                      >
                        {job.link.label} <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SKILLS GRID ═══ */}
      <section id="skills" className="skills-section">
        <div className="container">
          <motion.div {...reveal}>
            <div className="micro-label">
              <span className="micro-star">
                <Asterisk size={14} strokeWidth={2.8} />
              </span>
              Capabilities
            </div>
            <h2 className="section-heading">
              SKILLS &amp; <span className="muted-word">TOOLING.</span>
            </h2>
          </motion.div>

          <div className="skills-grid">
            {SKILL_COLUMNS.map((col, i) => (
              <motion.div
                key={col.title}
                className="skill-col"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <div className="skill-idx">{col.idx}</div>
                <h3>{col.title}</h3>
                <ul className="skill-list">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EDUCATION & FAQ ACCORDION ═══ */}
      <section id="education" className="edu-faq-section">
        <div className="container">
          <div className="edu-faq-grid">
            <motion.div {...reveal}>
              <div className="micro-label">
                <span className="micro-star">
                  <Asterisk size={14} strokeWidth={2.8} />
                </span>
                Education &amp; Languages
              </div>
              <h2 className="section-heading" style={{ marginBottom: 32 }}>
                ACADEMIC <span className="muted-word">BASE.</span>
              </h2>
              <div>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="edu-row">
                    <div>
                      <div className="edu-deg">{edu.degree}</div>
                      <div className="edu-school">{edu.school}</div>
                    </div>
                    <div className="edu-right">
                      <div className="edu-year">{edu.year}</div>
                      <div className="edu-city">{edu.city}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="lang-row">
                {LANGUAGES.map((lang) => (
                  <span key={lang} className="pill-tag">
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div {...reveal}>
              <div className="micro-label">
                <span className="micro-star">
                  <Asterisk size={14} strokeWidth={2.8} />
                </span>
                Quick Answers
              </div>
              <h2 className="section-heading" style={{ marginBottom: 32 }}>
                FAQ<span className="muted-word">.</span>
              </h2>
              <div>
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="faq-item">
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <span>{faq.q}</span>
                        <span className={`faq-icon ${isOpen ? "open" : ""}`}>
                          <Plus size={18} strokeWidth={2.5} />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            style={{ overflow: "hidden" }}
                          >
                            <div className="faq-answer">{faq.a}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT CTA BANNER WITH FORM ═══ */}
      <section id="contact" className="cta-wrap">
        <div className="container">
          <div className="cta-banner">
            <div className="form-card">
              <h3>Reach Out to Me</h3>
              <p>Send a message directly or copy my email on the right.</p>
              <form onSubmit={handleFormSubmit}>
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={3}
                    required
                    placeholder="Tell me about the role or project..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="form-submit"
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending"
                    ? "Sending..."
                    : formStatus === "sent"
                      ? "Message Sent ✓"
                      : "Send Message →"}
                </button>
                {formStatus === "sent" && (
                  <p className="form-feedback success">
                    Thanks! Your message was sent directly to my inbox.
                  </p>
                )}
                {formStatus === "error" && (
                  <p className="form-feedback error">{formError}</p>
                )}
              </form>
            </div>

            <motion.div className="cta-copy" {...reveal}>
              <h2>
                LET&apos;S
                <br />
                CREATE
                <br />
                TOGETHER.
              </h2>
              <p>
                Open to Applied AI, LLM agent engineering, and full-stack
                opportunities. Reach out by email, phone, or LinkedIn.
              </p>
              <div className="cta-quick">
                <button
                  type="button"
                  className="orange-arrow-btn invert"
                  style={{ textTransform: "none", letterSpacing: "0.01em" }}
                  onClick={handleCopyEmail}
                >
                  {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                  {emailCopied ? "Copied!" : CONTACT.email}
                </button>
                <a
                  href={CONTACT.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="orange-arrow-btn invert"
                >
                  Resume <ArrowUpRight size={14} />
                </a>
                <a href={CONTACT.phoneHref} className="orange-arrow-btn">
                  <Phone size={14} />
                  {CONTACT.phone}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="micro-label" style={{ marginBottom: 4 }}>
                <span className="micro-star">
                  <Asterisk size={14} strokeWidth={2.8} />
                </span>
                Applied AI Developer
              </div>
              <p className="footer-bio">
                Building reliable LLM agents, RAG systems, voice assistants, and
                full-stack web apps in TypeScript, Python, and Next.js.
              </p>
              <div className="footer-contact-links">
                <a
                  href={CONTACT.gmailHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Mail size={14} style={{ display: "inline", marginRight: 6 }} />
                  {CONTACT.email}
                </a>
                <a href={CONTACT.phoneHref}>
                  <Phone size={14} style={{ display: "inline", marginRight: 6 }} />
                  {CONTACT.phone}
                </a>
              </div>
            </div>

            <div>
              <div className="footer-col-title">Navigation</div>
              <div className="footer-col-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#work">Work</a>
                <a href="#process">Process</a>
                <a href="#experience">Experience</a>
                <a href="#contact">Contact</a>
              </div>
            </div>

            <div>
              <div className="footer-col-title">Socials</div>
              <div className="footer-col-links">
                <a href={CONTACT.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href={CONTACT.gmailHref} target="_blank" rel="noreferrer">
                  Email ↗
                </a>
                <a href={CONTACT.resume} target="_blank" rel="noreferrer">
                  Resume ↗
                </a>
              </div>
            </div>
          </div>

          <div className="footer-wordmark">
            Bimal<sup>®</sup>
          </div>
        </div>

        <div className="footer-bar">
          <div className="container footer-bar-inner">
            <span>© {new Date().getFullYear()} Bimal P.B. All rights reserved.</span>
            <span>Mangaluru, India · Applied AI Developer</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
