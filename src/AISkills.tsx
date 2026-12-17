import { useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Bot, Braces, CheckCircle2, ChevronRight, Code2, FileText, GitBranch, Layers3, ShieldCheck, Workflow } from "lucide-react";
import "./AISkills.css";

type SkillGroup = "agent" | "harness" | "inference" | "rag" | "sdd" | "tooling";
const groups: { id: SkillGroup; number: string; label: string; summary: string; icon: typeof Bot }[] = [
  { id: "agent", number: "01", label: "AGENT SKILLS", summary: "Reusable capabilities for agents", icon: Bot },
  { id: "harness", number: "02", label: "HARNESS ENGINEERING", summary: "The runtime around an agent", icon: Workflow },
  { id: "inference", number: "03", label: "INFERENCE ENGINEERING", summary: "Efficient model execution", icon: Layers3 },
  { id: "rag", number: "04", label: "RAG ENGINEERING", summary: "Grounding with retrieved evidence", icon: FileText },
  { id: "sdd", number: "05", label: "SPEC-DRIVEN DEVELOPMENT", summary: "Turn intent into verified changes", icon: GitBranch },
  { id: "tooling", number: "06", label: "ENGINEERING SKILLKITS", summary: "Automated software delivery workflows", icon: Braces },
];

const details: Record<SkillGroup, { intro: string; skills: { name: string; description: string; tags: string[]; status: string }[] }> = {
  agent: {
    intro: "An agent skill packages a focused capability into reusable instructions, supporting resources and an executable workflow. It gives an agent a repeatable way to complete a class of tasks without turning every request into a one-off prompt.",
    skills: [
      { name: "Skill design & anatomy", description: "Define a clear purpose, when-to-use guidance, step-by-step instructions, constraints and expected outputs. Keep each skill narrow, composable and easy to validate.", tags: ["SKILL.MD", "INSTRUCTIONS", "SCOPE"], status: "CORE CONCEPT" },
      { name: "Tool-aware workflows", description: "Describe which tools a skill may use, the required inputs, safe invocation order and how to interpret tool results. Separate instructions from the tools that perform actions.", tags: ["TOOL CONTRACTS", "INPUTS", "OUTPUTS"], status: "DESIGNING" },
      { name: "Resources & references", description: "Attach templates, examples, scripts and domain references only when they help the agent complete the task. Load supporting material progressively to keep context focused.", tags: ["REFERENCES", "TEMPLATES", "SCRIPTS"], status: "EXPLORING" },
      { name: "Validation & evaluation", description: "Test skills against realistic tasks, edge cases and failure conditions. Check output quality, tool selection, policy compliance and whether the skill knows when to stop.", tags: ["TEST CASES", "EVALUATION", "GUARDRAILS"], status: "PRACTICE" },
    ],
  },
  harness: {
    intro: "Harness engineering is the system design around an AI model: context assembly, tool contracts, permissions, state, orchestration, retries and observability.",
    skills: [
      { name: "Context engineering", description: "Assemble task instructions, relevant files, memory and retrieved evidence with explicit budgets and provenance.", tags: ["CONTEXT", "MEMORY", "RETRIEVAL"], status: "EXPLORING" },
      { name: "Tool orchestration", description: "Coordinate typed tools, validate arguments, preserve execution state and handle timeouts, retries and idempotency.", tags: ["TOOLS", "STATE", "RETRIES"], status: "BUILDING" },
      { name: "Policy & control", description: "Apply allowlists, authorization, action budgets and stop conditions before an agent performs consequential work.", tags: ["POLICY", "PERMISSIONS", "SAFETY"], status: "EXPLORING" },
    ],
  },
  inference: {
    intro: "Inference engineering focuses on serving models predictably: throughput, latency, memory, scheduling and the trade-offs behind token generation.",
    skills: [
      { name: "Prefill & decode", description: "Understand prompt processing versus token generation, and how each phase affects latency and compute utilization.", tags: ["PREFILL", "DECODE", "TTFT"], status: "LEARNING" },
      { name: "KV cache & memory", description: "Reason about context length, active sequences, cache precision and memory consumption during generation.", tags: ["KV CACHE", "VRAM", "PRECISION"], status: "LEARNING" },
      { name: "Batching & serving", description: "Explore continuous batching, concurrency, queueing and the balance between throughput and per-request latency.", tags: ["BATCHING", "THROUGHPUT", "LATENCY"], status: "EXPLORING" },
    ],
  },
  rag: {
    intro: "RAG engineering builds evidence paths from source documents to grounded answers, preserving metadata and making retrieval quality measurable.",
    skills: [
      { name: "Ingestion & chunking", description: "Parse source content, preserve metadata and create semantically coherent passages.", tags: ["INGESTION", "CHUNKING", "METADATA"], status: "BUILDING" },
      { name: "Retrieval & reranking", description: "Combine lexical or semantic retrieval, filters and reranking to select relevant evidence.", tags: ["EMBEDDINGS", "HYBRID SEARCH", "RERANK"], status: "EXPLORING" },
      { name: "Grounding & evaluation", description: "Constrain generation to retrieved evidence and evaluate relevance, faithfulness and citation quality.", tags: ["GROUNDING", "CITATIONS", "EVALUATION"], status: "EXPLORING" },
    ],
  },
  sdd: {
    intro: "Spec-driven development makes requirements explicit before implementation and connects each change to tasks, tests and verification evidence.",
    skills: [
      { name: "Explore & specify", description: "Inspect the current system, define scope and express expected behavior as testable scenarios.", tags: ["EXPLORE", "SPECIFY", "SCENARIOS"], status: "PRACTICE" },
      { name: "Plan & implement", description: "Break requirements into ordered tasks and implement the smallest coherent change.", tags: ["PLAN", "TASKS", "IMPLEMENT"], status: "PRACTICE" },
      { name: "Verify & reconcile", description: "Run tests, inspect the diff and document whether implementation satisfies each requirement.", tags: ["TESTS", "DIFF REVIEW", "VERIFY"], status: "PRACTICE" },
    ],
  },
  tooling: {
    intro: "A collection of focused engineering skill concepts for repeatable delivery tasks. These are presented as work areas, not claims of autonomous production deployment.",
    skills: [
      { name: "CI/CD pipeline creator", description: "Generate pipeline structures around build, security scan, test and deploy stages for common CI platforms.", tags: ["GITHUB ACTIONS", "GITLAB CI", "JENKINS"], status: "BUILT CONCEPT" },
      { name: "Infrastructure & containerization", description: "Create Terraform-oriented infrastructure scaffolds and application containerization workflows.", tags: ["TERRAFORM", "DOCKER", "IAC"], status: "BUILT CONCEPT" },
      { name: "Test automation & security scanner", description: "Plan automated test coverage and integrate code or dependency security checks into delivery workflows.", tags: ["TESTING", "SAST", "DEPENDENCIES"], status: "BUILT CONCEPT" },
      { name: "Deployment manager", description: "Structure environment-aware deployment steps, release checks and post-deployment validation.", tags: ["RELEASES", "ENVIRONMENTS", "ROLLBACK"], status: "BUILT CONCEPT" },
    ],
  },
};

export default function AISkills() {
  const [active, setActive] = useState<SkillGroup>("agent");
  const selected = details[active];
  const group = groups.find((item) => item.id === active)!;
  return <main className="skills-page">
    <header className="skills-nav"><a href="/" className="skills-brand">ASN<span>®</span><small>ENGINEERING / 02</small></a><nav><a href="/ai">AI ENGINEERING</a><a href="/#work">WORK</a><a href="/#contact">CONTACT</a></nav><a href="/" className="skills-back"><ArrowLeft size={14}/> PORTFOLIO</a></header>
    <section className="skills-hero">
      <div className="skills-hero-meta"><span>FIELD NOTES / 2026—27</span><span>CAPABILITIES / REUSABLE WORKFLOWS</span></div>
      <div className="skills-hero-copy"><p className="skills-eyebrow"><i/> AGENTIC SYSTEMS / SKILL DESIGN</p><h1>SKILLS<br/><em>THAT SCALE.</em></h1><p>Reusable instructions, tools and workflows — designed to make intelligent systems more capable, controlled and repeatable.</p><a href="#skill-index">EXPLORE THE SKILL INDEX <ArrowDownRight size={16}/></a></div>
      <div className="skills-hero-orbit" aria-hidden="true"><div className="skills-orbit orbit-a"/><div className="skills-orbit orbit-b"/><div className="skills-orbit-core"><Bot size={42}/></div><span>CAPABILITY / 001</span></div>
      <div className="skills-hero-foot"><span>ASN / AI SYSTEMS</span><span>01 — 06 / DOMAINS</span></div>
    </section>
    <section className="skills-index" id="skill-index">
      <div className="skills-section-label"><span>01 / SKILL CATEGORIES</span><span>SELECT A DOMAIN ↘</span></div>
      <div className="skills-index-heading"><h2>One system.<br/><em>Distinct disciplines.</em></h2><p>Agent Skills is its own discipline here — separate from harness design, inference, retrieval and development workflows.</p></div>
      <div className="skills-tabs" role="tablist" aria-label="Skill categories">{groups.map(({id,number,label,summary,icon:Icon})=><button key={id} role="tab" aria-selected={active===id} className={active===id?"active":""} onClick={()=>setActive(id)}><span>{number}</span><Icon size={18}/><b>{label}</b><small>{summary}</small><ChevronRight size={15}/></button>)}</div>
      <div className="skills-detail" role="tabpanel">
        <div className="skills-detail-heading"><div><span>ACTIVE CATEGORY / {group.number}</span><h3>{group.label}</h3></div><p>{selected.intro}</p></div>
        <div className="skills-cards">{selected.skills.map((skill,index)=><article className="skill-card" key={skill.name}><div className="skill-card-top"><span>{group.number}.{String(index+1).padStart(2,"0")}</span><span>{skill.status}</span></div><h4>{skill.name}</h4><p>{skill.description}</p><div className="skill-tags">{skill.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="skill-card-foot"><span>CAPABILITY NOTE</span><CheckCircle2 size={15}/></div></article>)}</div>
      </div>
    </section>
    <section className="skills-principles"><div className="skills-section-label"><span>02 / DESIGN PRINCIPLES</span><span>SMALL / COMPOSABLE / VERIFIABLE</span></div><div className="skills-principles-grid"><h2>MAKE IT<br/><em>REPEATABLE.</em></h2><div className="skills-principles-list"><div><b>01 / CLEAR TRIGGER</b><p>Define when the skill should be used and when it should not.</p></div><div><b>02 / EXPLICIT CONTRACT</b><p>Document inputs, expected outputs, tools and constraints.</p></div><div><b>03 / PROGRESSIVE CONTEXT</b><p>Keep core instructions focused; load references only when needed.</p></div><div><b>04 / VERIFIED RESULTS</b><p>Test the workflow against normal cases, edge cases and failure paths.</p></div></div></div></section>
    <footer className="skills-footer"><div><span>ASN® / AGENTIC ENGINEERING</span><h2>Build skills.<br/><em>Build systems.</em></h2></div><div><a href="/ai">AI ENGINEERING LAB <ArrowUpRight size={14}/></a><a href="/">BACK TO PORTFOLIO <ArrowUpRight size={14}/></a><small>LEARN / BUILD / EVALUATE / REFINE</small></div></footer>
  </main>;
}
