import { useMemo, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, BrainCircuit, Check, ChevronRight, Database, GitBranch, Play, RotateCcw, Search, ShieldCheck } from "lucide-react";
import "./AIEngineering.css";

type Track = "sdd" | "harness" | "inference" | "rag";
const tracks: {id:Track; n:string; title:string; sub:string}[] = [
  {id:"sdd",n:"01",title:"SDD / OPENSPEC",sub:"Intent → executable change"},
  {id:"harness",n:"02",title:"HARNESS ENGINEERING",sub:"The system around an agent"},
  {id:"inference",n:"03",title:"INFERENCE ENGINEERING",sub:"Serving tokens efficiently"},
  {id:"rag",n:"04",title:"RAG SYSTEMS",sub:"Ground answers in evidence"}
];
const specs = [
  ["EXPLORE","Understand the current system","Inspect relevant code, constraints and existing behavior. Identify the smallest useful change and unknowns that need answers.","Exploration notes","Problem and scope are understood."],
  ["PROPOSE","Describe the intended change","Explain the motivation, expected behavior and compatibility considerations before implementation begins.","Change proposal","The why and the what are explicit."],
  ["SPECIFY","Write testable requirements","Express behavior as scenarios with clear preconditions, actions and observable outcomes.","Requirements / scenarios","Each requirement can be verified."],
  ["PLAN","Break work into ordered tasks","Map requirements to implementation tasks, dependencies and a verification strategy.","Implementation task list","Tasks are actionable and traceable."],
  ["IMPLEMENT","Make the smallest coherent change","Implement against the agreed specification. Keep the diff focused and update tests alongside behavior.","Code + tests","Implementation maps to requirements."],
  ["VERIFY","Prove the behavior","Run targeted tests, inspect the diff and check every scenario. Record deviations explicitly.","Verification report","Evidence supports completion."]
];
const harness = [
  ["CONTEXT","Assemble task instructions, relevant files, state and retrieved evidence. Keep context bounded and attributable.","Context package ready","Token budget + source relevance"],
  ["POLICY","Resolve permissions, tool allowlists, budgets and stop conditions before an action is proposed.","Policy decision: allow / deny","Least privilege + explicit limits"],
  ["TOOLS","Expose typed tools with validated inputs and predictable outputs. Treat tool results as untrusted data.","Validated tool request","Schema validation + authorization"],
  ["EXECUTE","Run the action, capture its result and preserve execution state. Handle timeouts and failures explicitly.","Action result captured","Timeout + idempotency + retry policy"],
  ["OBSERVE","Evaluate the result against the goal, record a trace and decide whether to continue, recover or stop.","Next action / final response","Evaluation + trace + stop rule"]
];
const rag = [
  ["INGEST","Accept source documents and preserve metadata such as title, origin, timestamp and access scope.","Source documents"],
  ["CHUNK","Split content into meaningful passages. Avoid breaking tables, code blocks or semantic sections unnecessarily.","Passage collection"],
  ["EMBED","Convert passages into vectors and store them alongside original text and metadata.","Vector index"],
  ["RETRIEVE","Embed the query and retrieve candidate passages using semantic or hybrid search.","Ranked candidates"],
  ["RERANK","Re-score candidates for relevance and keep a compact evidence set.","Selected evidence"],
  ["GENERATE","Construct a grounded prompt, generate an answer and return source references.","Answer + citations"]
];
const facts = [
  {tags:["portfolio","about","developer"],q:"What is this portfolio about?",a:"This portfolio presents a software engineer focused on backend systems, enterprise integration, data platforms and applied AI. It emphasizes practical engineering workflows rather than a list of tools."},
  {tags:["openspec","sdd","spec","specification"],q:"What is the OpenSpec work?",a:"The workflow explores a change from discovery and proposal through testable requirements, planning, implementation and verification. This page is an educational walkthrough, not a production OpenSpec service."},
  {tags:["harness","agent","tools","context","memory"],q:"What is Harness Engineering?",a:"Harness Engineering designs the environment around a model: context assembly, policy and permissions, typed tools, execution state, feedback, tracing and recovery. A reliable agent needs more than a prompt."},
  {tags:["inference","kv","cache","prefill","decode","batching","quantization"],q:"What is Inference Engineering?",a:"Inference Engineering focuses on model serving: request scheduling, prefill, decode, KV-cache memory, batching, quantization, latency and throughput. The explorer is an educational estimate, not a benchmark."},
  {tags:["projects","camel","marketpulse","synova","wildlife"],q:"What projects are featured?",a:"Featured work includes an XML/JSON transformer using Java, Spring Boot and Apache Camel; MarketPulse for financial-data ingestion; SYNOVA Agent for insurance workflows; and a wildlife-monitoring computer-vision concept."},
  {tags:["stocks","trading","holdings","finance"],q:"Does this show personal stock holdings?",a:"No. Financial visuals are demonstrations using simulated or public-style data. Personal holdings, broker account information and personal P&L are intentionally excluded."}
];
function Label({children,right}:{children:ReactNode;right?:string}){return <div className="lab-section-label"><span>{children}</span>{right&&<span>{right}</span>}</div>}

function SpecStudio(){
 const [index,setIndex]=useState(0); const [done,setDone]=useState<number[]>([]); const s=specs[index];
 return <div className="lab-workbench"><div className="workbench-heading"><div><small>CHANGE WORKFLOW / OPEN SPEC</small><h3>Make intent <em>executable.</em></h3></div><span>{done.length} / 06 VERIFIED</span></div>
 <div className="spec-layout"><div className="stage-list">{specs.map((x,i)=><button key={x[0]} className={index===i?"stage-button active":"stage-button"} onClick={()=>setIndex(i)}><i>{String(i+1).padStart(2,"0")}</i>{x[0]}{done.includes(i)&&<Check size={14}/>}<ChevronRight size={14}/></button>)}</div>
 <div className="stage-detail"><div className="stage-detail-top"><span>STAGE {String(index+1).padStart(2,"0")}</span><span>{done.includes(index)?"VERIFIED":"IN PROGRESS"}</span></div><h4>{s[1]}</h4><p>{s[2]}</p><div className="artifact-row"><span>EXPECTED ARTIFACT</span><b><GitBranch size={14}/>{s[3]}</b></div><div className="artifact-row"><span>EXIT CHECK</span><b><ShieldCheck size={14}/>{s[4]}</b></div><button className="lab-action" onClick={()=>setDone(old=>old.includes(index)?old.filter(n=>n!==index):[...old,index])}>{done.includes(index)?"Undo verification":"Mark stage verified"} <Check size={14}/></button></div></div>
 <p className="lab-footnote">Educational walkthrough. These controls track your progress locally; they do not invoke the OpenSpec CLI or modify a repository.</p></div>
}
function HarnessStudio(){
 const [index,setIndex]=useState(0); const [trace,setTrace]=useState<string[]>([]); const s=harness[index];
 const reset=()=>{setIndex(0);setTrace([])};
 return <div className="lab-workbench"><div className="workbench-heading"><div><small>AGENT RUNTIME / EXECUTION TRACE</small><h3>Inspect the <em>agent loop.</em></h3></div><button className="icon-action" onClick={reset} aria-label="Reset simulation"><RotateCcw size={15}/></button></div>
 <div className="harness-grid"><div className="harness-steps">{harness.map((x,i)=><button key={x[0]} className={index===i?"harness-step active":"harness-step"} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,"0")}</span><b>{x[0]}</b><i className={trace.length>i?"trace-dot done":"trace-dot"}/></button>)}</div>
 <div className="harness-inspector"><div className="stage-detail-top"><span>RUNTIME INSPECTOR</span><span>LOCAL SIMULATION</span></div><h4>{s[0]}</h4><p>{s[1]}</p><div className="inspector-block"><small>EMITTED EVENT</small><b>{s[2]}</b></div><div className="inspector-block"><small>CONTROL / SAFETY CHECK</small><b>{s[3]}</b></div><button className="lab-action" onClick={()=>{setTrace(old=>[...old,s[2]]);setIndex(old=>Math.min(old+1,harness.length-1))}} disabled={index===harness.length-1}>{index===harness.length-1?"Loop complete":"Execute next stage"} <Play size={13}/></button></div></div>
 <div className="trace-panel"><div><span>EXECUTION TRACE</span><span>{trace.length} EVENTS</span></div>{trace.length?trace.map((x,i)=><p key={i}><i>{String(i+1).padStart(2,"0")}</i>{x}<Check size={13}/></p>):<p className="trace-empty">No events yet. Execute the first stage to create a trace.</p>}</div>
 <p className="lab-footnote">Deterministic local simulation. No model call or external tool is executed.</p></div>
}
function InferenceExplorer(){
 const [batch,setBatch]=useState(8);const [context,setContext]=useState(4096);const [precision,setPrecision]=useState("BF16");
 const bytes=precision==="BF16"||precision==="FP16"?2:1;
 const kv=useMemo(()=>batch*context*32*2*128*bytes/(1024**3),[batch,context,bytes]);
 const load=Math.min(100,Math.round(batch*context/(64*8192)*100));
 return <div className="lab-workbench"><div className="workbench-heading"><div><small>MODEL SERVING / WORKLOAD EXPLORER</small><h3>Explore the <em>memory trade-off.</em></h3></div><span>ESTIMATE / NOT BENCHMARK</span></div>
 <div className="inference-layout"><div className="control-stack"><label className="range-control"><span>Concurrent sequences <b>{batch}</b></span><input type="range" min="1" max="64" value={batch} onChange={e=>setBatch(Number(e.target.value))}/><small>Batch size / active sequences</small></label><label className="range-control"><span>Context length <b>{context.toLocaleString("en-IN")}</b></span><input type="range" min="512" max="32768" step="512" value={context} onChange={e=>setContext(Number(e.target.value))}/><small>Tokens per sequence</small></label><label className="select-control"><span>KV cache precision</span><select value={precision} onChange={e=>setPrecision(e.target.value)}><option>BF16</option><option>FP16</option><option>FP8</option><option>INT8</option></select></label></div>
 <div className="inference-output"><small>ILLUSTRATIVE KV CACHE ESTIMATE</small><strong>{kv.toFixed(2)} <i>GiB</i></strong><p>Assumes 32 layers, 2 × 128 KV dimensions and the selected bytes per value.</p><div className="load-meter"><div><span>Relative workload index</span><b>{load}%</b></div><i><b style={{width:load+"%"}}/></i></div><div className="metric-pair"><div><small>ACTIVE TOKENS</small><b>{(batch*context).toLocaleString("en-IN")}</b></div><div><small>BYTES / VALUE</small><b>{bytes}</b></div></div></div></div>
 <p className="lab-footnote">Simplified educational estimate, not a model-specific capacity prediction. Real KV memory depends on architecture, GQA/MQA, cache layout and runtime overhead.</p></div>
}
function RagExplorer(){
 const [index,setIndex]=useState(0);const s=rag[index];
 return <div className="lab-workbench"><div className="workbench-heading"><div><small>RETRIEVAL AUGMENTED GENERATION</small><h3>Follow the <em>evidence path.</em></h3></div><span>PIPELINE / 06 STEPS</span></div>
 <div className="rag-pipeline">{rag.map((x,i)=><button key={x[0]} className={index===i?"rag-step active":"rag-step"} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,"0")}</span><b>{x[0]}</b><ChevronRight size={13}/></button>)}</div>
 <div className="rag-inspector"><div className="rag-icon"><Database size={22}/></div><div><small>PIPELINE STAGE / {String(index+1).padStart(2,"0")}</small><h4>{s[0]}</h4><p>{s[1]}</p><b>OUTPUT: {s[2]}</b></div></div><p className="lab-footnote">Conceptual architecture. Retrieval quality depends on document structure, chunking, embeddings, filters, ranking and evaluation.</p></div>
}
function KnowledgeAssistant(){
 const [query,setQuery]=useState("");const [answer,setAnswer]=useState("");const [sources,setSources]=useState<{id:string;title:string;excerpt:string}[]>([]);const [mode,setMode]=useState("");const [loading,setLoading]=useState(false);const [error,setError]=useState("");
 const ask=async(q:string)=>{setQuery(q);setLoading(true);setError("");setAnswer("");setSources([]);try{const response=await fetch((import.meta.env.VITE_ASSISTANT_API_URL||"http://localhost:8000")+"/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:q})});if(!response.ok)throw new Error("Assistant API returned "+response.status);const data=await response.json();setAnswer(data.answer);setSources(data.sources||[]);setMode(data.mode||"retrieval-only")}catch(e){setError(e instanceof Error?e.message:"Assistant API is unavailable");}finally{setLoading(false)}};
 return <div className="knowledge-card"><div className="knowledge-head"><div className="knowledge-mark"><BrainCircuit size={20}/></div><div><small>PORTFOLIO KNOWLEDGE / API CONNECTED</small><h3>Ask about the work.</h3></div><span className="local-pill">RAG PREVIEW</span></div>
 <form className="knowledge-input" onSubmit={e=>{e.preventDefault();if(query.trim())void ask(query.trim())}}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try “What is Harness Engineering?”" aria-label="Ask about this portfolio"/><button disabled={!query.trim()||loading} type="submit">{loading?"WAIT":"ASK"} <ArrowUpRight size={13}/></button></form>
 <div className="suggested-questions">{["What is the OpenSpec workflow?","What projects are featured?","Does this show personal stock holdings?"].map(q=><button key={q} onClick={()=>void ask(q)}>{q}<ArrowUpRight size={12}/></button>)}</div>
 {loading&&<div className="knowledge-answer"><small>RETRIEVING PORTFOLIO EVIDENCE</small><p>Searching the published knowledge base…</p></div>}
 {answer&&<div className="knowledge-answer"><small>ANSWER / {mode.toUpperCase()}</small><p>{answer}</p>{sources.length>0&&<div className="knowledge-sources"><b>SOURCES</b>{sources.map(s=><span key={s.id}>{s.id} · {s.title}</span>)}</div>}</div>}
 {error&&<div className="knowledge-answer"><small>ASSISTANT API UNAVAILABLE</small><p>{error}. Start the FastAPI service described in the repository's backend/README.md, then try again.</p></div>}
 <p className="lab-footnote">Answers are retrieved from the portfolio knowledge file. Generated answers require a configured local Ollama model; without it the API returns source excerpts.</p></div>
}
export default function AIEngineering(){
 const [active,setActive]=useState<Track>("sdd");const current=tracks.find(x=>x.id===active)??tracks[0];
 return <main className="ai-lab-page"><header className="minimal-nav"><a href="/" className="minimal-brand">ASN<span>®</span><small>ENGINEERING / 01</small></a><nav><a href="/#work">WORK</a><a href="/#about">ABOUT</a><a href="/#contact">CONTACT</a></nav><a href="/" className="nav-back"><ArrowLeft size={14}/> PORTFOLIO</a></header>
 <section className="minimal-hero"><div className="minimal-hero-top"><span>FIELD NOTES / 2026—27</span><span>ARTIFICIAL INTELLIGENCE × SYSTEMS</span></div><div className="minimal-hero-content"><p className="minimal-eyebrow"><i/> A PRACTICAL STUDY OF THE SYSTEMS AROUND AI</p><h1>BEYOND<br/><em>THE MODEL.</em></h1><p className="minimal-intro">Specifications, agent runtimes, inference systems and retrieval — explored as engineering disciplines, not just model features.</p><a href="#interactive-lab" className="minimal-scroll">EXPLORE THE LAB <ArrowDownRight size={16}/></a></div><div className="minimal-hero-index"><span>ASN / AI SYSTEMS</span><span>01 — 04 / INTERACTIVE TRACKS</span></div></section>
 <section className="ai-track-section" id="interactive-lab"><Label right="SELECT A DOMAIN TO EXPLORE">01 / ENGINEERING DOMAINS</Label><div className="ai-track-heading"><h2>Understand the layers.<br/><em>Engineer the whole system.</em></h2><p>Each environment is a small interactive model of an engineering workflow. Change its state and inspect the consequences.</p></div>
 <div className="minimal-tabs" role="tablist" aria-label="AI engineering domains">{tracks.map(t=><button key={t.id} role="tab" aria-selected={active===t.id} className={active===t.id?"active":""} onClick={()=>setActive(t.id)}><span>{t.n}</span><b>{t.title}</b><small>{t.sub}</small><ArrowUpRight size={15}/></button>)}</div><div className="track-intro"><div><span>ACTIVE ENVIRONMENT / {current.n}</span><h3>{current.title}</h3></div><p>{current.sub}</p></div>
 {active==="sdd"&&<SpecStudio/>}{active==="harness"&&<HarnessStudio/>}{active==="inference"&&<InferenceExplorer/>}{active==="rag"&&<RagExplorer/>}</section>
 <section className="architecture-section"><Label right="NOT JUST PROMPTS">02 / SYSTEMS VIEW</Label><div className="architecture-heading"><h2>The model is<br/><em>one component.</em></h2><p>Production AI systems emerge from the contracts between data, retrieval, orchestration, inference and observability.</p></div><div className="architecture-stack">{[{n:"05",t:"OBSERVABILITY",d:"Traces / metrics / evaluations",i:"Observe"},{n:"04",t:"ORCHESTRATION & HARNESS",d:"Tools / policies / state / routing",i:"Coordinate"},{n:"03",t:"INFERENCE RUNTIME",d:"Scheduling / memory / token generation",i:"Serve"},{n:"02",t:"MODEL",d:"Weights / context / structured output",i:"Reason"},{n:"01",t:"DATA & KNOWLEDGE",d:"Documents / indexes / source systems",i:"Ground"}].map(x=><div className="architecture-row" key={x.n}><span>{x.n}</span><b>{x.t}</b><small>{x.d}</small><i>{x.i}</i></div>)}</div></section>
 <section className="knowledge-section"><Label right="LOCAL PROTOTYPE / NO EXTERNAL API">03 / PORTFOLIO ASSISTANT</Label><div className="knowledge-layout"><div><h2>Ask about<br/><em>the work.</em></h2><p>A small preview of how a portfolio-aware assistant could help visitors explore projects, engineering interests and technical decisions.</p></div><KnowledgeAssistant/></div></section>
 <footer className="minimal-footer"><div><span>ASN® / ENGINEERING NOTES</span><h2>Build the<br/><em>whole system.</em></h2></div><div className="minimal-footer-links"><a href="/">BACK TO PORTFOLIO <ArrowUpRight size={14}/></a><a href="https://github.com/ArvinthSN/Portfolio/tree/feat/brutalist-portfolio" target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={14}/></a><small>LEARN / BUILD / MEASURE / REFINE</small></div></footer></main>
}
