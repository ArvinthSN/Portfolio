import { useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Braces, Cpu, GitBranch, Layers3, Network, Radio, Workflow, Zap } from "lucide-react";

const tracks = [
  { id: "sdd", number: "01", label: "SPEC-DRIVEN DEVELOPMENT", title: "MAKE THE SPEC THE SOURCE OF TRUTH.", intro: "Turn intent into an executable path. Define what should change, why it matters, and how the result will be verified before implementation begins.", color: "acid", steps: ["EXPLORE", "SPECIFY", "PLAN", "IMPLEMENT", "VERIFY"], tools: ["OpenSpec", "Git", "TypeScript", "CLI workflows"], note: "A workflow-first approach to reducing ambiguity and keeping implementation aligned with requirements." },
  { id: "harness", number: "02", label: "HARNESS ENGINEERING", title: "DESIGN THE ENVIRONMENT AROUND THE MODEL.", intro: "An agent is more than a prompt. The harness coordinates context, tools, permissions, execution, state, feedback and recovery around a model.", color: "violet", steps: ["CONTEXT", "POLICY", "TOOLS", "EXECUTE", "OBSERVE"], tools: ["Tool contracts", "Context assembly", "State & memory", "Tracing"], note: "Exploring reliable agent loops: bounded actions, explicit tool schemas, observable steps and controlled recovery." },
  { id: "inference", number: "03", label: "INFERENCE ENGINEERING", title: "TURN MODEL COMPUTE INTO A PRODUCT EXPERIENCE.", intro: "The serving path determines how quickly, efficiently and reliably a model responds. Optimize the complete path from request admission to generated tokens.", color: "blue", steps: ["REQUEST", "SCHEDULER", "PREFILL", "DECODE", "STREAM"], tools: ["KV cache", "Batching", "Quantization", "Latency & throughput"], note: "A systems-level learning track focused on serving architecture, memory pressure, concurrency and performance trade-offs." },
];

function FlowDiagram({ track }: { track: typeof tracks[number] }) {
  const positions = [["50%", "8%"], ["88%", "37%"], ["74%", "86%"], ["26%", "86%"], ["12%", "37%"]];
  return <div className={`ai-flow ai-flow-${track.color}`}>
    <div className="flow-orbit orbit-one" /><div className="flow-orbit orbit-two" />
    <div className="flow-core"><span>{track.number}</span><b>{track.id === "sdd" ? "SPEC" : track.id === "harness" ? "AGENT" : "LLM"}</b><small>ENGINE</small></div>
    <div className="flow-nodes">{track.steps.map((step, i) => <div className="flow-node" key={step} style={{ left: positions[i][0], top: positions[i][1] } as CSSProperties}><i>{String(i + 1).padStart(2, "0")}</i><b>{step}</b></div>)}</div>
    <div className="flow-caption">SYSTEM MAP / {track.number}</div>
  </div>;
}

export default function AIEngineering() {
  const [active, setActive] = useState("sdd");
  const track = tracks.find((item) => item.id === active) ?? tracks[0];
  return <main className="ai-page">
    <header className="ai-nav"><a href="/" className="ai-brand">ASN<span>®</span><small>ENGINEERING NOTES / 01</small></a><div className="ai-nav-right"><span><i /> AI SYSTEMS LAB / ONLINE</span><a href="/">PORTFOLIO <ArrowUpRight size={14}/></a></div></header>
    <section className="ai-hero">
      <div className="ai-hero-grid" />
      <div className="ai-hero-meta"><span>FIELD NOTES / 2026—27</span><span>ARTIFICIAL INTELLIGENCE × SYSTEMS</span></div>
      <div className="ai-hero-title"><p className="ai-eyebrow"><span /> ENGINEERING THE LAYERS AROUND INTELLIGENCE</p><h1>BEYOND<br/><em>THE MODEL.</em></h1><div className="ai-hero-bottom"><p>From specifications to agent harnesses to inference runtimes — the systems that make AI useful in the real world.</p><a href="#tracks" aria-label="Explore engineering tracks"><ArrowDown /></a></div></div>
      <div className="ai-hero-graphic" aria-hidden="true"><div className="ai-sphere"><div className="sphere-core">AI</div><i/><i/><i/><b>INTELLIGENCE / IN MOTION</b></div><span className="graphic-index">FIG. 001 — SYSTEM STACK</span></div>
      <div className="ai-side-index">S / 01<br/>H / 02<br/>I / 03</div>
    </section>
    <div className="ai-ticker"><div>{Array.from({length:4},(_,i)=><span key={i}>SPECIFY ✳ ORCHESTRATE ✳ SERVE ✳ OBSERVE ✳ OPTIMIZE ✳ </span>)}</div></div>
    <section className="ai-intro" id="tracks"><div className="ai-section-label"><span>01 / ENGINEERING DOMAINS</span><span>SELECT A SYSTEM ↓</span></div><h2>THREE LAYERS.<br/><em>ONE ENGINEERING MINDSET.</em></h2>
      <div className="ai-track-tabs">{tracks.map(t=><button key={t.id} className={active===t.id?"selected":""} onClick={()=>setActive(t.id)}><span>{t.number}</span>{t.label}<ArrowUpRight size={16}/></button>)}</div>
    </section>
    <section className={`ai-detail ai-detail-${track.color}`} key={track.id}>
      <div className="ai-detail-copy"><div className="ai-detail-kicker"><span>DOMAIN / {track.number}</span><span>INTERACTIVE SYSTEM MAP</span></div><h2>{track.title}</h2><p>{track.intro}</p><div className="ai-process">{track.steps.map((step,i)=><div key={step}><span>{String(i+1).padStart(2,"0")}</span><b>{step}</b>{i!==track.steps.length-1&&<i>→</i>}</div>)}</div><div className="ai-tools"><span>TOOLS & CONCEPTS</span><div>{track.tools.map(tool=><b key={tool}>{tool}</b>)}</div></div></div>
      <FlowDiagram track={track}/>
    </section>
    <section className="ai-deepdive"><div className="ai-section-label"><span>02 / WHAT I’M EXPLORING</span><span>CONCEPTS → PRACTICE</span></div><div className="ai-cards">
      <article><div className="ai-card-icon"><GitBranch/></div><span>SDD / OPENSPEC</span><h3>CHANGE<br/>WITH INTENT.</h3><p>Structured change proposals, requirements, implementation tasks and verification. Exploring CLI workflow extensions that make spec-driven work practical.</p><small>SPEC → PLAN → BUILD → VERIFY</small></article>
      <article><div className="ai-card-icon"><Workflow/></div><span>AGENT / HARNESS</span><h3>CONTROL<br/>THE LOOP.</h3><p>Tool interfaces, context boundaries, execution state, guardrails and traceable actions. Building an engineering foundation for agents that can be inspected and improved.</p><small>CONTEXT → ACTION → FEEDBACK</small></article>
      <article><div className="ai-card-icon"><Cpu/></div><span>MODEL / INFERENCE</span><h3>OPTIMIZE<br/>THE TOKENS.</h3><p>Prefill and decode, KV-cache behavior, batching, quantization and serving trade-offs — connecting model behavior with runtime constraints.</p><small>LATENCY × THROUGHPUT × COST</small></article>
    </div></section>
    <section className="ai-stack"><div><div className="ai-section-label"><span>03 / SYSTEMS VIEW</span><span>NOT JUST PROMPTS</span></div><h2>THE MODEL<br/>IS ONE <em>COMPONENT.</em></h2></div><div className="ai-stack-visual"><div className="stack-row"><span>05</span><b>OBSERVABILITY</b><small>TRACES / METRICS / EVALUATION</small></div><div className="stack-row"><span>04</span><b>ORCHESTRATION</b><small>ROUTES / TOOLS / STATE</small></div><div className="stack-row"><span>03</span><b>INFERENCE RUNTIME</b><small>SCHEDULING / MEMORY / TOKENS</small></div><div className="stack-row stack-model"><span>02</span><b>MODEL</b><small>WEIGHTS / CONTEXT / OUTPUT</small></div><div className="stack-row"><span>01</span><b>DATA & CONTEXT</b><small>RETRIEVAL / PROMPTS / INPUTS</small></div><p>AN AI SYSTEM IS THE SUM OF ITS INTERFACES, CONSTRAINTS AND FEEDBACK LOOPS.</p></div></section>
    <footer className="ai-footer"><div className="ai-section-label"><span>04 / CONTINUE THE CONVERSATION</span><span>ASN / AI SYSTEMS</span></div><h2>BUILD THE<br/><em>WHOLE SYSTEM.</em></h2><div className="ai-footer-bottom"><a href="/" className="ai-back"><ArrowLeft size={16}/> BACK TO MAIN PORTFOLIO</a><a href="https://github.com/ArvinthSN" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><span>LEARN / BUILD / MEASURE / REFINE</span></div></footer>
  </main>;
}
