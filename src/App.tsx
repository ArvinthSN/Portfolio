import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowUp, Github, Linkedin, Mail, Menu, X, MoveUpRight, Command, Braces, Cpu, Database, Layers3, Radio, Sparkles, Activity, Code2 } from "lucide-react";
import * as THREE from "three";
import AKFace from "./AKFace";
import AIEngineering from "./AIEngineering";
import { motion, useReducedMotion } from "motion/react";

const projects = [
  {
    id: "01", type: "INTEGRATION / JAVA", title: "XML ↔ JSON\nTRANSFORMER",
    description: "An integration playground exploring message transformation, routing and enterprise-ready data exchange with Apache Camel and Spring Boot.",
    stack: ["JAVA", "SPRING BOOT", "APACHE CAMEL", "POSTGRESQL"],
    tone: "lime", shape: "orbit",
  },
  {
    id: "02", type: "FINTECH / DATA", title: "MARKET\nPULSE",
    description: "A modular financial data platform for market discovery, ingestion and analytics — designed around clear provider boundaries and reliable APIs.",
    stack: ["FASTAPI", "POSTGRESQL", "PYTHON", "TYPESCRIPT"],
    tone: "paper", shape: "bars",
  },
  {
    id: "03", type: "AI / INSURANCE", title: "SYNOVA\nAGENT",
    description: "An insurance aggregation concept connecting user needs with intelligent workflows, agent-assisted discovery and structured comparisons.",
    stack: ["LLM", "AGENTS", "PYTHON", "API DESIGN"],
    tone: "orange", shape: "nodes",
  },
  {
    id: "04", type: "COMPUTER VISION", title: "WILDLIFE\nMONITORING",
    description: "A computer-vision platform concept combining object detection and an API layer to support wildlife monitoring workflows.",
    stack: ["YOLOV8", "FASTAPI", "PYTHON", "VISION"],
    tone: "dark", shape: "scan",
  },
];

const capabilities = [
  { n: "01", title: "BACKEND SYSTEMS", detail: "Java · Spring Boot · Apache Camel · REST APIs", icon: Braces },
  { n: "02", title: "INTELLIGENT SYSTEMS", detail: "LLMs · RAG · Agent workflows · Python", icon: Sparkles },
  { n: "03", title: "DATA & FINTECH", detail: "Market data · ETL · PostgreSQL · Analytics", icon: Activity },
  { n: "04", title: "PLATFORM ENGINEERING", detail: "Docker · CI/CD · Cloud fundamentals · Testing", icon: Layers3 },
];

function usePointer() {
  useEffect(() => {
    const move = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
}

function ThreeSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.TorusKnotGeometry(1.12, 0.35, 180, 24, 2, 5);
    const material = new THREE.MeshStandardMaterial({
      color: "#d5f36a", metalness: 0.78, roughness: 0.22,
      wireframe: false,
    });
    const sculpture = new THREE.Mesh(geometry, material);
    sculpture.rotation.set(0.45, 0.2, -0.25);
    group.add(sculpture);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.05, 1),
      new THREE.MeshBasicMaterial({ color: "#d5f36a", wireframe: true, transparent: true, opacity: 0.14 }),
    );
    wire.rotation.set(0.3, 0.2, 0);
    group.add(wire);

    scene.add(new THREE.AmbientLight("#ffffff", 1.25));
    const key = new THREE.DirectionalLight("#efffc2", 3.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight("#ff704b", 18, 12);
    rim.position.set(-3, -2, 2);
    scene.add(rim);

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    const onMove = (event: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      targetY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
      targetX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.25;
    };
    host.addEventListener("mousemove", onMove);

    const resize = () => {
      if (!host) return;
      const width = host.clientWidth;
      const height = host.clientHeight;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!reduced) {
        group.rotation.y += (targetY - group.rotation.y) * 0.035 + 0.0025;
        group.rotation.x += (targetX - group.rotation.x) * 0.035 + 0.0015;
        sculpture.rotation.z += 0.002;
        wire.rotation.y -= 0.0012;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("mousemove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [reduced]);

  return <div className="three-stage" ref={mountRef} aria-label="Interactive 3D lime metallic sculpture" />;
}

function Marquee() {
  const words = ["SYSTEMS THINKING", "CURIOSITY", "RELIABLE SOFTWARE", "USEFUL AI"];
  return (
    <div className="marquee" aria-label="Systems thinking, curiosity, reliable software, useful AI">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-content" key={copy} aria-hidden={copy === 1}>
            {words.map((word) => <span key={word}>{word}<b>✳</b></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ shape }: { shape: string }) {
  return (
    <div className={`project-visual visual-${shape}`}>
      {shape === "orbit" && <><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="orbit-core" /><span className="visual-label">MESSAGE / FLOW</span></>}
      {shape === "bars" && <><div className="bar-grid">{[36, 58, 42, 76, 52, 90, 65, 100, 70, 84, 48, 72].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div><span className="visual-label">MARKET / SIGNAL</span></>}
      {shape === "nodes" && <><div className="node-lines" /><div className="node n1" /><div className="node n2" /><div className="node n3" /><div className="node n4" /><div className="node n5" /><span className="visual-label">AGENT / NETWORK</span></>}
      {shape === "scan" && <><div className="scan-circle"><div /><div /><div /></div><span className="scan-cross">+</span><span className="visual-label">VISION / DETECT</span></>}
      <span className="visual-index">FIG. {shape === "orbit" ? "01" : shape === "bars" ? "02" : shape === "nodes" ? "03" : "04"}</span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const reduced = useReducedMotion();
  usePointer();
  if (window.location.pathname === "/ai" || window.location.pathname === "/ai/") return <AIEngineering />;

  const filters = ["ALL", "BACKEND", "AI / AGENTS", "FINTECH"];
  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "BACKEND") return project.id === "01";
    if (activeFilter === "AI / AGENTS") return project.id === "03" || project.id === "04";
    return project.id === "02";
  });

  return (
    <main>
      <div className="cursor-glow" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Arvinth home">ASN<span>®</span></a>
        <div className="header-center"><span className="status-dot" /> OPEN TO ENGINEERING OPPORTUNITIES</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {[["WORK", "#work"], ["ABOUT", "#about"], ["AI ENGINEERING", "/ai"], ["LAB", "#lab"], ["CONTACT", "#contact"]].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<MoveUpRight size={12} /></a>
          ))}
        </nav>
      </header>

      <section className="hero section-grid" id="top">
        <div className="hero-meta mono"><span>INDEPENDENT MINDSET<br />ENGINEERING PRACTICE</span><span>11° 00' N<br />INDIA / IST</span></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SOFTWARE ENGINEER / BUILDER</p>
          <h1>BUILDING<br /><em>INTELLIGENT</em><br />SYSTEMS<span className="lime-dot">.</span></h1>
          <div className="hero-bottom">
            <p>Curious about how things work.<br />Serious about making them useful.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight /></a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-stamp mono">OBJECT / 001<br />THOUGHT IN MOTION</div>
          <AKFace />
          <div className="art-caption mono"><span>FIG. 001 — FORM / FUNCTION</span><span>INTERACTIVE STUDY</span></div>
        </div>
        <div className="hero-index mono"><span>SCROLL TO EXPLORE</span><span>© ASN / 2026—27</span></div>
      </section>

      <Marquee />

      <section className="intro section-grid" id="about">
        <div className="section-kicker"><span>01 / THE PERSON</span><span className="kicker-mark">↘</span></div>
        <div className="intro-main">
          <h2>NOT JUST CODE.<br /><span>CONNECTED THINKING.</span></h2>
          <div className="intro-columns">
            <p className="intro-lead">I’m Arvinth — a software engineer interested in the space where backend systems, data and artificial intelligence meet.</p>
            <div className="intro-detail">
              <p>I enjoy understanding the full picture: how services communicate, how data moves, where systems fail and how thoughtful engineering makes products more dependable.</p>
              <p>Currently exploring enterprise integration, distributed patterns, agentic workflows and financial-data applications.</p>
              <a href="#contact" className="text-link">LET’S BUILD SOMETHING <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
        <div className="intro-side mono"><span>BASED IN</span><strong>INDIA</strong><span>FOCUSING ON</span><strong>BACKEND × AI</strong><span>WORKING STYLE</span><strong>LEARN / BUILD / REFINE</strong></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div className="section-kicker"><span>02 / SELECTED WORK</span><span className="kicker-mark">↘</span></div>
          <div className="heading-row"><h2>IDEAS INTO<br /><em>INTERFACES.</em></h2><p>Selected experiments, systems<br />and things built along the way.</p></div>
          <div className="filter-row">{filters.map((filter) => <button className={activeFilter === filter ? "filter active" : "filter"} key={filter} onClick={() => setActiveFilter(filter)}>{filter}<span>{filter === "ALL" ? "04" : filter === "BACKEND" ? "01" : filter === "AI / AGENTS" ? "02" : "01"}</span></button>)}</div>
        </div>
        <div className="project-list">
          {visibleProjects.map((project, index) => (
            <motion.article className={`project-card project-${project.tone}`} key={project.id}
              initial={reduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}>
              <div className="project-top mono"><span>{project.id} / {project.type}</span><ArrowUpRight size={19} /></div>
              <ProjectVisual shape={project.shape} />
              <div className="project-info"><h3>{project.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3><div className="project-description"><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="capabilities section-grid">
        <div className="section-kicker"><span>03 / TECHNICAL UNIVERSE</span><span className="kicker-mark">↘</span></div>
        <div className="capability-main"><h2>TOOLS ARE<br /><em>EXTENSIONS.</em></h2><p className="capability-sub">The interesting part is knowing what to build, why it matters and how the pieces fit together.</p>
          <div className="capability-list">{capabilities.map(({ n, title, detail, icon: Icon }) => <div className="capability-row" key={n}><span className="mono">{n}</span><div><h3>{title}</h3><p>{detail}</p></div><Icon /></div>)}</div>
        </div>
        <aside className="capability-aside"><div className="aside-note mono">A WORKING<br />VOCABULARY</div><div className="tech-cloud"><span>JAVA</span><span>PYTHON</span><span>SPRING</span><span>CAMEL</span><span>LLM</span><span>RAG</span><span>SQL</span><span>DOCKER</span><span>API</span></div><div className="aside-foot mono">ALWAYS LEARNING<br />NEVER FINISHED.</div></aside>
      </section>

      <section className="lab-section" id="lab">
        <div className="lab-header"><div className="section-kicker"><span>04 / OPEN EXPERIMENTS</span><span className="kicker-mark">↘</span></div><h2>THE<br /><em>LABORATORY.</em></h2><p>Curiosity, prototypes and systems thinking — made visible.</p></div>
        <div className="lab-grid">
          <article className="lab-card lab-ai"><div className="lab-card-top mono"><span><Sparkles size={14} /> AI / AGENT SYSTEMS</span><span>LAB 001</span></div><div className="lab-graphic neural-graphic"><div className="neural-core">AI</div>{Array.from({length: 8}, (_, i) => <i key={i} className={`neural-node node-${i + 1}`} />}</div><h3>MAKE MACHINES<br />MORE USEFUL.</h3><p>Exploring LLM applications, retrieval systems, tool use and agent workflows.</p><span className="lab-status">EXPLORING / BUILDING</span></article>
          <article className="lab-card lab-fintech"><div className="lab-card-top mono"><span><Activity size={14} /> FINANCIAL DATA</span><span>LAB 002</span></div><div className="market-demo"><div className="demo-top mono"><span>MARKET SIGNAL / DEMO</span><span>SIMULATED DATA</span></div><div className="demo-value">DATA<span> / IN MOTION</span></div><svg viewBox="0 0 540 150" role="img" aria-label="Illustrative market data waveform"><path d="M0 110 C30 98 40 120 68 83 S105 102 135 70 S171 93 200 57 S239 84 265 46 S304 72 333 55 S366 61 395 28 S433 57 460 22 S500 45 540 8" fill="none" stroke="#11130f" strokeWidth="3"/><path d="M0 110 C30 98 40 120 68 83 S105 102 135 70 S171 93 200 57 S239 84 265 46 S304 72 333 55 S366 61 395 28 S433 57 460 22 S500 45 540 8 L540 150 L0 150Z" fill="url(#area)" opacity=".24"/><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#11130f"/><stop offset="1" stopColor="#d5f36a" stopOpacity="0"/></linearGradient></defs></svg><div className="demo-axis mono"><span>09:15</span><span>11:30</span><span>13:45</span><span>15:30</span></div></div><h3>READ THE<br />SIGNAL.</h3><p>Market-data pipelines, visual analytics and strategy research using public or simulated datasets.</p><span className="lab-status">NO PERSONAL HOLDINGS / NO BROKER DATA</span></article>
        </div>
        <p className="lab-disclaimer mono">FINTECH VISUALS ARE DEMONSTRATION CONCEPTS. NO PERSONAL INVESTMENT DATA IS DISPLAYED.</p>
      </section>

      <section className="approach-section">
        <div className="section-kicker"><span>05 / HOW I THINK</span><span className="kicker-mark">↘</span></div>
        <div className="approach-content"><h2>UNDERSTAND.<br /><em>DESIGN.</em><br />DELIVER.</h2><div className="approach-aside"><p>Good engineering is more than making something work. It is making the system understandable, resilient and ready to evolve.</p><div className="approach-stamp">THINK<br />IN SYSTEMS<span>✳</span></div></div></div>
      </section>

      <footer id="contact">
        <div className="footer-top"><div className="section-kicker"><span>06 / THE NEXT CONNECTION</span><span className="kicker-mark">↘</span></div><p>HAVE A GOOD<br />PROBLEM?</p></div>
        <a className="footer-cta" href="mailto:hello@arvinth.dev">LET’S TALK<span><ArrowUpRight /></span></a>
        <div className="footer-bottom"><a className="brand" href="#top">ASN<span>®</span></a><div className="social-links"><a href="https://github.com/ArvinthSN" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LINKEDIN</a><a href="mailto:hello@arvinth.dev"><Mail size={16} /> EMAIL</a></div><span className="mono copyright">DESIGNED TO THINK DIFFERENTLY · © 2026</span></div>
      </footer>
      <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={17} /></button>
    </main>
  );
}