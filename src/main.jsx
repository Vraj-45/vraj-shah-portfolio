import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Menu, X, Code2, Braces, Smartphone, Database, Cloud, Cpu, Terminal,
  Layers3, Globe2, Zap, ExternalLink, MapPin, Download, CheckCircle2,
  Sparkles, Workflow, Monitor, ChevronRight
} from "lucide-react";
import "./styles.css";

const email = "vs1010792@gmail.com";
const phone = "+91 7778083487";
const github = "https://github.com/vraj22cs081";
const skills = [
  { title: "Frontend", icon: Monitor, items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "React Query"] },
  { title: "Mobile", icon: Smartphone, items: ["React Native", "Expo", "Expo Router", "NativeWind", "Zod"] },
  { title: "Backend", icon: Braces, items: ["Node.js", "Express.js", "Socket.IO", "REST APIs"] },
  { title: "Data & Cloud", icon: Database, items: ["MongoDB", "SQL / Oracle DB", "Redis", "AWS S3", "Firebase"] },
  { title: "AI & Engineering", icon: Cpu, items: ["Python", "OpenCV", "Scikit-learn", "NumPy", "Pandas", "ONNX Runtime"] },
  { title: "Tools", icon: Workflow, items: ["Git & GitHub", "Docker", "OPC UA", "Terra API"] }
];
const experiences = [
  {
    company: "CrossAgile", place: "Ireland · Remote", role: "React Native Developer", date: "September 2026 — Present",
    tag: "ENTERPRISE PRODUCT",
    points: [
      "Engineering Wageio, an enterprise cross-platform payroll and workforce operations platform for Web, iOS and Android.",
      "Building with React Native, Expo Router v6, TypeScript and NativeWind / Tailwind CSS.",
      "Developing Staff Lifecycle Management, employee banking and salary structures, TimeClock & Timesheets, and subscription paywalls.",
      "Delivering employee self-service flows for payslips, work hours, leave requests and banking details."
    ]
  },
  {
    company: "ZIGNUTS Technolabs", place: "Gandhinagar, India", role: "MERN Stack Developer Intern", date: "July 2025 — June 2026",
    tag: "WEB · MOBILE · WELLNESS",
    points: [
      "Completed hands-on training across React.js, Next.js, TypeScript, React Native, Node.js, Socket.IO, Redis and AWS S3.",
      "Contributed to a live, client-facing AI-powered wellness app for iOS and Android using React Native CLI.",
      "Integrated wearable activity data through Terra API and built activity tracking, streaks, rewards and freeze functionality.",
      "Implemented Firebase push notifications to support user engagement."
    ]
  },
  {
    company: "CEAT Tyres", place: "Halol, Gujarat", role: "Associate Training Intern", date: "May 2024 — June 2024",
    tag: "COMPUTER VISION",
    points: [
      "Developed an automated tyre quality assessment system using machine learning and computer vision.",
      "Worked with Python 3.10, OpenCV, OPC UA, NeoAPI and ONNX Runtime for industrial communication and model deployment.",
      "Performed image annotation with LabelImg and data handling with Pandas."
    ]
  }
];
const projects = [
  {
    number: "01", name: "AI Evaluation Platform", category: "EDTECH · AI",
    description: "A classroom management platform for faculty to create classes, distribute assignments and manage submissions, with AI-assisted grading and real-time notifications.",
    impact: "Up to 80% less manual evaluation time", stack: ["React.js", "Node.js", "Express", "MongoDB", "Firebase Storage", "Groq API"],
    icon: Cpu, glow: "violet"
  },
  {
    number: "02", name: "Wageio", category: "ENTERPRISE · WORKFORCE",
    description: "A cross-platform payroll and workforce operations suite, spanning employee lifecycle, time tracking, timesheets, leave workflows and employee self-service.",
    impact: "Web · iOS · Android", stack: ["React Native", "Expo Router v6", "TypeScript", "NativeWind"],
    icon: Layers3, glow: "cyan", current: true
  },
  {
    number: "03", name: "AI Wellness Application", category: "HEALTH TECH · MOBILE",
    description: "A client-facing wellness experience that connects wearable activity data with habit-building features, streaks, rewards and engagement notifications.",
    impact: "Wearable data integration via Terra API", stack: ["React Native CLI", "Terra API", "Firebase", "Push Notifications"],
    icon: Zap, glow: "pink"
  },
  {
    number: "04", name: "B2B E-Commerce Retail System", category: "COMMERCE · FULL STACK",
    description: "A multi-agency platform connecting retailers and agency owners, automating order workflows and reducing manual coordination.",
    impact: "60% less manual coordination", stack: ["React.js", "Node.js", "Express.js", "SQL"],
    icon: Globe2, glow: "blue"
  }
];
const techOrbit = [
  ["React", "⚛", "react"], ["TypeScript", "TS", "ts"], ["Node.js", "⬡", "node"],
  ["MongoDB", "🍃", "mongo"], ["Python", "Py", "python"], ["AWS", "aws", "aws"]
];

function Reveal({ children, delay = 0, className = "" }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: .65, delay, ease: [.2,.7,.2,1] }}>{children}</motion.div>;
}
function SectionHead({ eyebrow, title, detail }) {
  return <div className="section-head"><div className="eyebrow"><span />{eyebrow}</div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: .001 });
  const nav = [["About","about"],["Experience","experience"],["Skills","skills"],["Projects","projects"],["Contact","contact"]];
  const closeMenu = () => setMenuOpen(false);
  return <div className="app-shell">
    <motion.div className="scroll-progress" style={{ scaleX }} />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">V<span>.</span></span><span>VRAJ SHAH<small>DEVELOPER PORTFOLIO</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.2}}><span className="pulse-dot"/> BUILDING DIGITAL EXPERIENCES <span className="availability-line"/></motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>HELLO, I'M VRAJ SHAH</motion.p>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.45,duration:.7}}>Turning ideas into<br/><span className="gradient-text">digital reality.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>Full Stack & Mobile Developer crafting scalable web platforms, cross-platform apps and intelligent products with thoughtful engineering.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.8}}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/Vraj-Shah-Resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Download resume</a>
          </motion.div>
          <motion.div className="hero-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <span className="social-divider"/><span>GUJARAT, INDIA · AVAILABLE FOR OPPORTUNITIES</span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.88}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.3}}>
          <div className="visual-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="core-glow"/>
          <div className="code-window">
            <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>vraj.dev / profile.tsx</span><span className="window-lock">● LIVE</span></div>
            <div className="code-content">
              <div className="code-line"><span className="ln">01</span><span className="purple">const</span> <span className="cyan">developer</span> = {'{'}</div>
              <div className="code-line indent"><span className="ln">02</span><span className="pink">name</span>: <span className="green">'Vraj Shah'</span>,</div>
              <div className="code-line indent"><span className="ln">03</span><span className="pink">role</span>: <span className="green">'Full Stack Developer'</span>,</div>
              <div className="code-line indent"><span className="ln">04</span><span className="pink">focus</span>: [</div>
              <div className="code-line indent2"><span className="ln">05</span><span className="green">'Web'</span>, <span className="green">'Mobile'</span>, <span className="green">'AI'</span></div>
              <div className="code-line indent"><span className="ln">06</span>],</div>
              <div className="code-line indent"><span className="ln">07</span><span className="pink">mindset</span>: <span className="green">'Build. Learn. Evolve.'</span></div>
              <div className="code-line"><span className="ln">08</span>{'}'};</div>
              <div className="code-line code-comment"><span className="ln">09</span>// Always shipping something better_</div>
            </div>
          </div>
          <div className="float-chip chip-top"><Code2 size={15}/> Clean code, clear thinking</div>
          <div className="float-chip chip-bottom"><Sparkles size={15}/> Ideas → Impact</div>
          <div className="orbit-label label-one">REACT</div><div className="orbit-label label-two">NODE</div><div className="orbit-label label-three">AI / ML</div>
          <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHead eyebrow="01 / THE PERSON BEHIND THE CODE" title={<>Engineering with <span className="gradient-text">purpose.</span></>} detail="A little about my approach, my journey and what I bring to a team."/>
        <div className="about-grid">
          <Reveal className="about-story"><div className="story-mark">“</div><p className="story-lead">I enjoy building products that solve real problems — from polished interfaces to the systems powering them.</p><p>I'm a Full Stack & Mobile Developer with experience across production web and mobile applications. I work across the stack, collaborate with teams, and enjoy turning complex requirements into reliable, user-friendly experiences.</p><p>My journey spans enterprise workforce software, AI-powered wellness products and industrial computer vision — giving me a practical perspective on building for different users and environments.</p><a className="text-link" href={`mailto:${email}`}>Let's build something meaningful <ArrowUpRight size={16}/></a></Reveal>
          <Reveal delay={.12} className="stats-panel"><div className="stat-card"><strong>9.32<span>/10</span></strong><label>ACADEMIC CGPA</label><small>CHARUSAT · B.Tech CSE</small></div><div className="stat-card"><strong>3<span>+</span></strong><label>INDUSTRY EXPERIENCES</label><small>Product, mobile & computer vision</small></div><div className="stat-card"><strong>4<span>+</span></strong><label>PROJECT SPOTLIGHTS</label><small>Across web, mobile & AI</small></div><div className="stat-card stat-note"><Sparkles size={21}/><strong>Curious by default.</strong><small>Always exploring better ways to build.</small></div></Reveal>
        </div>
      </section>

      <section className="experience section-wrap section-pad" id="experience">
        <SectionHead eyebrow="02 / THE JOURNEY SO FAR" title={<>Experience that <span className="gradient-text">builds.</span></>} detail="Where I've learned, contributed and shipped real-world software."/>
        <div className="timeline">{experiences.map((job,i)=><Reveal key={job.company} delay={i*.08} className="timeline-item"><div className="timeline-rail"><span className="timeline-dot"/><span className="timeline-line"/></div><article className="experience-card"><div className="experience-top"><div><div className="experience-tag">{job.tag}</div><h3>{job.role}</h3><div className="company-line">{job.company}<span> / </span><small>{job.place}</small></div></div><div className="experience-date">{job.date}</div></div><ul>{job.points.map(p=><li key={p}><ChevronRight size={15}/><span>{p}</span></li>)}</ul></article></Reveal>)}</div>
      </section>

      <section className="skills section-wrap section-pad" id="skills">
        <SectionHead eyebrow="03 / MY TOOLKIT" title={<>Tools of the <span className="gradient-text">trade.</span></>} detail="A versatile toolkit for building complete digital products — from interface to infrastructure."/>
        <div className="skills-grid">{skills.map((group,i)=>{const Icon=group.icon;return <Reveal key={group.title} delay={i*.06} className="skill-card"><div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item=><span key={item}>{item}</span>)}</div></Reveal>})}</div>
        <div className="toolbelt"><span className="toolbelt-label">ALWAYS IN THE WORKFLOW</span><div className="toolbelt-items"><span><Github size={16}/> Git & GitHub</span><span><Terminal size={16}/> VS Code</span><span><Cloud size={16}/> AWS</span><span><Layers3 size={16}/> Docker</span><span><Zap size={16}/> Agile mindset</span></div></div>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHead eyebrow="04 / SELECTED WORK" title={<>Things I've <span className="gradient-text">helped create.</span></>} detail="A selection of products and projects across enterprise software, mobile experiences and AI."/>
        <div className="projects-grid">{projects.map((project,i)=>{const Icon=project.icon;return <Reveal key={project.number} delay={i*.07} className={`project-card glow-${project.glow}`}><div className="project-top"><span className="project-number">{project.number} / 04</span><span className="project-category">{project.category}</span></div><div className="project-art"><div className="art-grid"/><div className="art-orb"/><div className="art-icon"><Icon size={35}/></div><span className="art-code">&lt; / &gt;</span>{project.current&&<span className="current-label"><span/> CURRENTLY BUILDING</span>}</div><div className="project-info"><h3>{project.name}</h3><p>{project.description}</p><div className="project-impact"><CheckCircle2 size={15}/>{project.impact}</div><div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div></div></Reveal>})}</div>
        <p className="project-footnote"><span className="tiny-star">✳</span> Selected work and contributions. Some projects are private or client-owned and cannot be linked publicly.</p>
      </section>

      <section className="education section-wrap section-pad" id="education">
        <div className="education-card"><div className="education-symbol"><Layers3 size={28}/></div><div className="education-content"><div className="eyebrow"><span/> 05 / THE FOUNDATION</div><h2>Learning never <span className="gradient-text">stops.</span></h2><h3>Bachelor of Technology · Computer Science & Engineering</h3><p>Charotar University of Science and Technology (CHARUSAT) <span>·</span> Gujarat, India</p><div className="education-meta"><span>SEPTEMBER 2022 — JUNE 2026</span><strong>CGPA&nbsp; 9.32 / 10</strong></div></div><div className="education-side"><div className="achievement"><span>✦</span><div><b>NPTEL</b><small>Database Management System · Top 5%</small></div></div><div className="achievement"><span>✦</span><div><b>NPTEL</b><small>Elite Badge · DSA Using Java</small></div></div></div></div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="contact-panel"><div className="contact-orb"/><div className="contact-content"><div className="eyebrow"><span/> 06 / YOUR NEXT MOVE</div><h2>Have a good idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p>I'm open to exciting opportunities, collaborations and conversations about building great products. My inbox is always open.</p><a className="button button-primary contact-button" href={`mailto:${email}?subject=Let's%20connect`}>Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-details"><a href={`mailto:${email}`}><span className="contact-icon"><Mail size={17}/></span><span><small>EMAIL ME</small>{email}</span><ArrowUpRight size={16}/></a><a href={`https://wa.me/${phone.replaceAll(" ","").replace("+","")}?text=Hi%20Vraj%2C%20I%20found%20your%20portfolio.`} target="_blank" rel="noreferrer"><span className="contact-icon"><Phone size={17}/></span><span><small>WHATSAPP ME</small>{phone}</span><ArrowUpRight size={16}/></a><a href={`tel:${phone.replaceAll(" ","")}`}><span className="contact-icon"><Phone size={17}/></span><span><small>CALL DIRECTLY</small>{phone}</span><ArrowUpRight size={16}/></a><a href={github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={17}/></span><span><small>GITHUB</small>github.com/Vraj-45</span><ArrowUpRight size={16}/></a><div className="contact-location"><MapPin size={16}/> Gujarat, India</div></div></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">V<span>.</span></span><span>VRAJ SHAH<small>BUILT WITH CURIOSITY</small></span></a><span>© {new Date().getFullYear()} Vraj Shah. Designed & built with care.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);
