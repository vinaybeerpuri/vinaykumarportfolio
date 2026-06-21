import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Github, Linkedin, Mail, Phone, Download, ExternalLink, ArrowRight,
  Code2, Database, Server, Cloud, Wrench, Brain, GraduationCap,
  Briefcase, Award, Send, MapPin, Sparkles, Cpu, Layers, FileText,
} from "lucide-react";
import { ChatBot } from "@/components/ChatBot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beerpuri Vinay Kumar — Frontend & Full-Stack Developer" },
      { name: "description", content: "Portfolio of Beerpuri Vinay Kumar — CSE student building React apps, full-stack platforms, and AI-powered tools." },
      { property: "og:title", content: "Beerpuri Vinay Kumar — Developer Portfolio" },
      { property: "og:description", content: "Frontend Developer | Full-Stack Developer | AI Enthusiast" },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SKILL_GROUPS = [
  { icon: Code2, title: "Frontend", color: "from-cyan-400/30 to-blue-500/20",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Responsive Design"] },
  { icon: Server, title: "Backend", color: "from-violet-400/30 to-fuchsia-500/20",
    items: ["Node.js", "Express.js", "REST APIs"] },
  { icon: Database, title: "Database", color: "from-emerald-400/30 to-teal-500/20",
    items: ["MongoDB", "MySQL", "DB Management"] },
  { icon: Cpu, title: "Programming", color: "from-amber-400/30 to-orange-500/20",
    items: ["JavaScript", "Python", "C", "Java basics"] },
  { icon: Layers, title: "Core CS", color: "from-pink-400/30 to-rose-500/20",
    items: ["Data Structures", "Operating Systems", "DBMS", "Networks", "SDLC"] },
  { icon: Wrench, title: "Tools", color: "from-sky-400/30 to-indigo-500/20",
    items: ["Git", "GitHub", "VS Code", "Postman", "npm"] },
  { icon: Cloud, title: "Cloud", color: "from-blue-400/30 to-cyan-500/20",
    items: ["AWS Fundamentals", "Cloud Architecture", "GenAI with AWS"] },
  { icon: Brain, title: "Service Mgmt", color: "from-purple-400/30 to-violet-500/20",
    items: ["ServiceNow Administration"] },
];

const PROJECTS = [
  {
    title: "VINORA",
    subtitle: "YouTube Clone — Video Streaming Platform",
    description: "Full-stack video streaming platform with browsing, auth, downloads, and premium subscription management.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
    features: ["Auth", "Streaming", "Recommendations", "Likes & Comments", "Premium Subs", "Payments"],
    accent: "from-rose-500/40 via-fuchsia-500/30 to-violet-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
  {
    title: "Justify",
    subtitle: "AI Legal / Document Assistance",
    description: "AI-based platform that simplifies complex information processing through intelligent assistance.",
    tech: ["React.js", "AI", "REST APIs"],
    features: ["AI workflows", "User-friendly UI", "Responsive"],
    accent: "from-cyan-500/40 via-sky-500/30 to-indigo-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
  {
    title: "AI Interview Coach",
    subtitle: "Practice & Feedback Platform",
    description: "AI-powered interview prep — mock interviews, generated feedback, and progress tracking.",
    tech: ["React.js", "AI", "Node.js"],
    features: ["Mock interviews", "AI feedback", "Question bank", "Performance tracking"],
    accent: "from-emerald-500/40 via-teal-500/30 to-cyan-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
  {
    title: "Pusthakalaya Library Hub",
    subtitle: "Digital Library Management",
    description: "Manage books, users, and resources with full CRUD operations and search.",
    tech: ["React.js", "Node.js", "MongoDB"],
    features: ["Book search", "Resource mgmt", "User mgmt", "CRUD"],
    accent: "from-amber-500/40 via-orange-500/30 to-rose-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
  {
    title: "Farmtech Registration",
    subtitle: "Academic Database Project",
    description: "Registration system built around a normalized database schema for farm-tech use cases.",
    tech: ["MySQL", "SQL", "DBMS"],
    features: ["Schema design", "Queries", "Forms"],
    accent: "from-lime-500/40 via-emerald-500/30 to-teal-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
  {
    title: "Operating System Projects",
    subtitle: "Banker's, Deadlock, Philosophers, Free Space",
    description: "Classic OS algorithm implementations exploring concurrency and resource management.",
    tech: ["C", "OS Concepts"],
    features: ["Banker's Algorithm", "Deadlock Detection", "Dining Philosophers", "Free Space Mgmt"],
    accent: "from-indigo-500/40 via-violet-500/30 to-purple-500/40",
    repo: "https://github.com/vinaybeerpuri",
  },
];

const ALL_TECH = Array.from(new Set(PROJECTS.flatMap((p) => p.tech)));

const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    org: "Elevate Skills",
    period: "17 May 2026 – 17 Jul 2026",
    points: [
      "Developed full-stack web applications end-to-end",
      "Built React interfaces and integrated backend APIs",
      "Worked with databases and applied debugging practices",
    ],
  },
  {
    role: "AWS Solutions Architecture — Job Simulation",
    org: "Forage",
    period: "Virtual",
    points: ["Designed scalable hosting architecture concepts"],
  },
  {
    role: "Deloitte Data Analytics — Job Simulation",
    org: "Forage",
    period: "Virtual",
    points: ["Data analysis and forensic technology concepts"],
  },
  {
    role: "Quantitative Research — Job Simulation",
    org: "Forage",
    period: "Virtual",
    points: ["Price analysis and risk modelling concepts"],
  },
];

const CERTIFICATIONS = [
  "ServiceNow Certified System Administrator (CSA)",
  "AWS Solutions Architecture Job Simulation — Forage",
  "Deloitte Data Analytics Job Simulation",
  "Quantitative Research Job Simulation — Forage",
  "Generative AI with AWS",
  "GenAI for Everyone",
  "Python Essentials 1 — Cisco Networking Academy",
  "CLA Programming Essentials in C — Cisco Networking Academy",
];

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundFX />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Resume />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-[oklch(0.55_0.22_280/0.35)] blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 h-[520px] w-[520px] rounded-full bg-[oklch(0.65_0.20_195/0.30)] blur-3xl animate-blob" style={{ animationDelay: "-4s" }} />
      <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-[oklch(0.60_0.22_320/0.30)] blur-3xl animate-blob" style={{ animationDelay: "-8s" }} />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass-strong flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-[color:var(--primary-foreground)] font-bold">V</span>
          <span className="hidden sm:inline">Vinay<span className="text-gradient">.dev</span></span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-1.5 text-sm font-medium text-[color:var(--primary-foreground)] shadow-lg shadow-cyan-500/20 transition hover:opacity-90 md:inline-flex">
          Hire me
        </a>
        <button onClick={() => setOpen((v) => !v)} className="md:hidden rounded-full p-2 hover:bg-white/5" aria-label="Menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </nav>
      {open && (
        <div className="absolute top-16 w-[92%] max-w-5xl glass-strong rounded-2xl p-3 md:hidden animate-fade-up">
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a onClick={() => setOpen(false)} href={`#${n.id}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-white/5">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-32 pb-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"/><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"/></span>
            Available for internships & roles
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
            Beerpuri <br/><span className="text-gradient">Vinay Kumar</span>
          </h1>
          <p className="mt-5 font-mono text-sm text-muted-foreground sm:text-base">
            Frontend Developer<span className="text-primary"> // </span>Full-Stack Developer<span className="text-accent"> // </span>AI Enthusiast
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            CSE student passionate about building elegant interfaces and intelligent full-stack applications. I love
            shipping things with React, exploring core systems concepts, and turning ideas into real, useful products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-medium text-[color:var(--primary-foreground)] shadow-lg shadow-violet-500/20 transition hover:opacity-90">
              View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/>
            </a>
            <a href="#resume" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium hover:bg-white/10">
              <Download className="h-4 w-4"/> Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium hover:bg-white/10">
              <Mail className="h-4 w-4"/> Contact Me
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-muted-foreground">
            <a href="https://github.com/vinaybeerpuri" target="_blank" rel="noreferrer" className="hover:text-foreground transition"><Github className="h-5 w-5"/></a>
            <a href="https://www.linkedin.com/in/vinay-beerpuri-904ab5375/" target="_blank" rel="noreferrer" className="hover:text-foreground transition"><Linkedin className="h-5 w-5"/></a>
            <a href="mailto:beerpurivinaykumar799@gmail.com" className="hover:text-foreground transition"><Mail className="h-5 w-5"/></a>
            <span className="ml-3 hidden items-center gap-1 text-xs sm:inline-flex"><MapPin className="h-3.5 w-3.5"/> India</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/30 via-violet-500/30 to-fuchsia-500/30 blur-2xl" />
          <div className="relative glass-strong rounded-[2rem] p-6">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80"/>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80"/>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80"/>
              </div>
              <span>~/vinay/portfolio.tsx</span>
            </div>
            <div className="mt-6 flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 blur-md opacity-70"/>
                <div className="relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 font-display text-3xl font-bold text-[color:var(--primary-foreground)] animate-float">
                  BV
                </div>
              </div>
              <div>
                <p className="font-display text-lg font-semibold">Vinay Kumar</p>
                <p className="text-xs text-muted-foreground">B.Tech CSE • VITS • '27</p>
                <p className="mt-1 text-xs text-primary">● online</p>
              </div>
            </div>
            <pre className="mt-6 overflow-x-auto rounded-xl bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-muted-foreground">
{`const dev = {
  name: "Vinay Kumar",
  stack: ["React", "Node", "Mongo"],
  focus: ["UI", "Full-Stack", "AI"],
  learning: "every day",
};`}
            </pre>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                { k: "6+", v: "Projects" },
                { k: "8+", v: "Certs" },
                { k: "10+", v: "Tech" },
              ].map((s) => (
                <div key={s.v} className="glass rounded-xl py-3">
                  <p className="font-display text-xl font-bold text-gradient">{s.k}</p>
                  <p className="text-[11px] text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="About" title="A builder learning by shipping." />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass rounded-2xl p-6 md:col-span-2">
            <div className="flex items-center gap-3 text-primary">
              <Sparkles className="h-5 w-5"/><span className="font-mono text-xs uppercase tracking-widest">Bio</span>
            </div>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I'm a passionate software development student with a strong interest in frontend development and building
              innovative applications. I work with technologies like <span className="text-foreground">React.js</span> and
              explore core CS — operating systems, databases, and concurrency. I enjoy learning new tools, solving real
              problems, and improving both technical and communication skills. My goal is to become a skilled software
              developer and contribute to impactful technology projects.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Frontend Development","React Applications","Full Stack","AI Apps","Software Engineering"].map((t) => (
                <span key={t} className="rounded-full glass px-3 py-1 text-xs">{t}</span>
              ))}
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 text-accent">
              <GraduationCap className="h-5 w-5"/><span className="font-mono text-xs uppercase tracking-widest">Education</span>
            </div>
            <p className="mt-4 font-display text-lg font-semibold">B.Tech — Computer Science & Engineering</p>
            <p className="mt-1 text-sm text-muted-foreground">Vignan Institute of Technology and Science</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs">
              Expected Graduation <span className="text-gradient font-semibold">2027</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Skills" title="Tools I build with." sub="A snapshot of the stack I use across UI, services, and infrastructure." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map(({ icon: Icon, title, items, color }) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl glass p-5 transition hover:-translate-y-1 hover:bg-white/[0.08]">
              <div className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${color} opacity-0 transition group-hover:opacity-100`} />
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-xl bg-white/5 p-2.5">
                  <Icon className="h-5 w-5 text-primary"/>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((i) => (
                    <li key={i} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-muted-foreground">{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const filters = useMemo(() => ["All", ...ALL_TECH], []);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Projects" title="Selected work." sub="Filter by technology to explore." />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                filter === f
                  ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-[color:var(--primary-foreground)] shadow-md shadow-violet-500/20"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {list.map((p) => (
            <article key={p.title} className="group relative overflow-hidden rounded-3xl glass p-6 transition hover:-translate-y-1">
              <div className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${p.accent} opacity-30 blur-2xl transition group-hover:opacity-50`} />
              <div className="relative">
                <div className={`mb-5 h-40 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${p.accent} relative`}>
                  <div className="absolute inset-0 grid-bg opacity-50" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-display text-3xl font-bold text-white/90 drop-shadow">{p.title}</span>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="text-sm text-primary">{p.subtitle}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px]">{t}</span>
                  ))}
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-primary"/> {f}</li>
                  ))}
                </ul>
                <div className="mt-5 flex gap-2">
                  <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs hover:bg-white/10">
                    <Github className="h-3.5 w-3.5"/> Code
                  </a>
                  <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-3 py-1.5 text-xs font-medium text-[color:var(--primary-foreground)]">
                    <ExternalLink className="h-3.5 w-3.5"/> Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Experience" title="Where I've been building." />
        <ol className="relative ml-3 border-l border-white/10">
          {EXPERIENCE.map((e, i) => (
            <li key={i} className="mb-10 ml-6 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="absolute -left-2.5 grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 ring-4 ring-[color:var(--background)]">
                <Briefcase className="h-3 w-3 text-[color:var(--primary-foreground)]"/>
              </span>
              <div className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
                </div>
                <p className="text-sm text-primary">{e.org}</p>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="mt-1.5 h-1 w-1 rounded-full bg-accent"/>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Certifications" title="Continuous learning." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c) => (
            <div key={c} className="group flex items-start gap-3 rounded-2xl glass p-5 transition hover:-translate-y-1 hover:bg-white/[0.08]">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30">
                <Award className="h-5 w-5 text-primary"/>
              </div>
              <p className="text-sm leading-relaxed">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading kicker="Resume" title="My CV at a glance." />
        <div className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"/>
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"/>
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs">
                <FileText className="h-3.5 w-3.5 text-primary"/> Resume / CV
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold">Beerpuri Vinay Kumar — Resume</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                A concise overview of my education, projects, skills, and experience. Updated regularly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-medium text-[color:var(--primary-foreground)]">
                  <Download className="h-4 w-4"/> Download Resume
                </a>
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:bg-white/10">
                  See projects <ArrowRight className="h-4 w-4"/>
                </a>
              </div>
            </div>
            <div className="relative mx-auto h-48 w-36 rotate-3 rounded-xl bg-gradient-to-br from-white/15 to-white/5 p-3 shadow-2xl ring-1 ring-white/10">
              <div className="h-2 w-12 rounded bg-white/30"/>
              <div className="mt-2 space-y-1.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="h-1.5 rounded bg-white/15" style={{ width: `${60 + ((i * 7) % 35)}%` }}/>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Contact" title="Let's build something." sub="Open to internships, freelance, and full-time opportunities." />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <a href="mailto:beerpurivinaykumar799@gmail.com" className="flex items-center gap-4 rounded-2xl glass p-5 transition hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30"><Mail className="h-5 w-5 text-primary"/></div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="truncate text-sm">beerpurivinaykumar799@gmail.com</p>
              </div>
            </a>
            <a href="tel:+917993116212" className="flex items-center gap-4 rounded-2xl glass p-5 transition hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-400/30 to-teal-500/30"><Phone className="h-5 w-5 text-primary"/></div>
              <div><p className="text-xs text-muted-foreground">Phone</p><p className="text-sm">+91 7993116212</p></div>
            </a>
            <a href="https://www.linkedin.com/in/vinay-beerpuri-904ab5375/" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl glass p-5 transition hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-400/30 to-indigo-500/30"><Linkedin className="h-5 w-5 text-primary"/></div>
              <div><p className="text-xs text-muted-foreground">LinkedIn</p><p className="text-sm">vinay-beerpuri</p></div>
            </a>
            <a href="https://github.com/vinaybeerpuri" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl glass p-5 transition hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-400/30 to-rose-500/30"><Github className="h-5 w-5 text-primary"/></div>
              <div><p className="text-xs text-muted-foreground">GitHub</p><p className="text-sm">@vinaybeerpuri</p></div>
            </a>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3500); }}
            className="rounded-3xl glass-strong p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" />
              <Field label="Email" name="email" type="email" placeholder="you@domain.com" />
            </div>
            <Field className="mt-4" label="Subject" name="subject" placeholder="Project, role, or idea" />
            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea required rows={5} placeholder="Tell me a bit about it…"
                className="w-full resize-none rounded-xl bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-primary/60"/>
            </div>
            <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-medium text-[color:var(--primary-foreground)] shadow-lg shadow-violet-500/20 transition hover:opacity-90">
              <Send className="h-4 w-4"/> {sent ? "Message sent" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, className = "" }: { label: string; name: string; type?: string; placeholder?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} required placeholder={placeholder}
        className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-primary/60"/>
    </div>
  );
}

function Footer() {
  return (
    <footer className="px-6 pb-10 pt-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl glass px-6 py-5 sm:flex-row">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Beerpuri Vinay Kumar. Crafted with React & care.</p>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href="https://github.com/vinaybeerpuri" target="_blank" rel="noreferrer" className="hover:text-foreground"><Github className="h-4 w-4"/></a>
          <a href="https://www.linkedin.com/in/vinay-beerpuri-904ab5375/" target="_blank" rel="noreferrer" className="hover:text-foreground"><Linkedin className="h-4 w-4"/></a>
          <a href="mailto:beerpurivinaykumar799@gmail.com" className="hover:text-foreground"><Mail className="h-4 w-4"/></a>
        </div>
      </div>
    </footer>
  );
}
