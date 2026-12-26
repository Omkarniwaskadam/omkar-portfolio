import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X,
  Download, Sparkles, BrainCircuit, Code2, Database,
  ExternalLink, Command, Check, MapPin, GraduationCap, Award
} from "lucide-react";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

type Project = {
  id: string;
  title: string;
  type: string;
  summary: string;
  challenge: string;
  build: string;
  stack: string[];
  category: "AI / GENAI" | "PRODUCT" | "ENGINEERING";
  accent: string;
  visual: "lifeguard" | "localbiz" | "copilot";
  repoUrl?: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    id: "01",
    title: "LifeGuard AI",
    type: "AI FIRST-AID ASSISTANCE",
    summary: "A real-time first-aid assistance concept designed to make immediate medical guidance easier to access.",
    challenge: "In an urgent moment, people may need clear first-aid information without navigating complicated interfaces.",
    build: "Developed an AI-first-aid support application using the Gemini API to deliver instant medical guidance during critical health emergencies.",
    stack: ["Python", "Gemini API", "AI Application"],
    category: "AI / GENAI",
    accent: "coral",
    visual: "lifeguard",
    repoUrl: "https://github.com/Omkarniwaskadam/lifeguard-ai",
    liveUrl: "https://lifeguard-ai-p99l.onrender.com/"
  },
  {
    id: "02",
    title: "Localbiz Hub",
    type: "AI-INTEGRATED SOCIAL PLATFORM",
    summary: "A platform concept connecting people with local vendors and helping neighbourhood businesses get discovered.",
    challenge: "Local vendors need approachable ways to improve visibility, connect with nearby customers, and build community engagement.",
    build: "Built an AI-powered business discovery platform connecting users with local vendors to support community engagement and market reach.",
    stack: ["AI Integration", "Web Development", "Discovery"],
    category: "PRODUCT",
    accent: "lime",
    visual: "localbiz",
    repoUrl: "https://github.com/Omkarniwaskadam/localbiz-hub",
    liveUrl: ""
  },
  {
    id: "03",
    title: "Enterprise IT Support Copilot",
    type: "AGENTIC RAG · FORWARD DEPLOYED ENGINEERING",
    summary: "Turning a notebook-style Agentic RAG workflow into a deployable internal IT-support product.",
    challenge: "Useful retrieval workflows need to become usable tools: accessible through a product interface and connected to reliable services.",
    build: "An end-to-end FDE project that takes an Agentic RAG workflow into a deployable internal product, combining orchestration, vector search, model inference, and web search.",
    stack: ["LangGraph", "FastAPI", "Pinecone", "Groq", "Tavily", "HTML / CSS / JS"],
    category: "AI / GENAI",
    accent: "blue",
    visual: "copilot",
    repoUrl: "https://github.com/Omkarniwaskadam/Enterpraise-IT-Support-Agentic-RAG-Copilot",
    liveUrl: "https://enterpraise-it-support-agentic-rag-78nz.onrender.com/"
  }
];

const skillGroups = [
  { icon: Code2, title: "WEB & APPLICATIONS", subtitle: "Building usable product experiences", skills: ["HTML5", "CSS3", "JavaScript", "Django", "Flask", "Streamlit"] },
  { icon: BrainCircuit, title: "AI & INTELLIGENCE", subtitle: "From models to applied AI", skills: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Generative AI", "LLM Fine-Tuning"] },
  { icon: Database, title: "DATA & TOOLING", subtitle: "Working with data and developer tools", skills: ["Python", "MySQL", "PostgreSQL", "NumPy", "Pandas", "Git", "GitHub", "Google Colab"] }
];

function ProjectArtwork({ kind }: { kind: Project["visual"] }) {
  if (kind === "lifeguard") return (
    <div className="artwork life-art">
      <div className="life-orbit orbit-a" /><div className="life-orbit orbit-b" />
      <div className="life-cross">+</div><div className="life-heart">♥</div>
      <span className="art-caption">CARE, WITH A LITTLE INTELLIGENCE.</span>
      <span className="art-index">AI / 001</span>
    </div>
  );
  if (kind === "localbiz") return (
    <div className="artwork biz-art">
      <div className="biz-sun" />
      <div className="biz-card card-one"><span>LOCAL FINDS</span><b>Good things<br/>are nearby.</b><i>↗</i></div>
      <div className="biz-card card-two"><span>YOUR NEIGHBOURHOOD</span><b>01 — 24</b></div>
      <span className="art-caption">BUILT AROUND COMMUNITY.</span>
    </div>
  );
  return (
    <div className="artwork copilot-art">
      <div className="terminal-window">
        <div className="terminal-top"><i/><i/><i/><span>support_agent.py</span></div>
        <div className="terminal-lines"><span className="code-muted">01</span> <b>retrieve</b>(<em>"knowledge base"</em>)<br/><span className="code-muted">02</span> <b>reason</b>(context)<br/><span className="code-muted">03</span> <b>respond</b>(answer)<br/><span className="terminal-cursor">▍</span></div>
      </div>
      <div className="copilot-orbit">RAG <span>✳</span> AGENT</div>
      <span className="art-caption">FROM NOTEBOOK TO PRODUCT.</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState<Project | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const filteredProjects = useMemo(
    () => filter === "ALL" ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ok125837@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = "mailto:ok125837@gmail.com";
    }
  };

  return (
    <main id="top">
      <div className="page-grid" aria-hidden="true" />
      <header className="site-header shell">
        <a className="identity" href="#top" onClick={closeMenu}>
          <span className="identity-symbol">O<span>K</span></span>
          <span className="identity-name">OMKAR KADAM<small>AI / ML DEVELOPER</small></span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>Work <sup>01</sup></a>
          <a href="#about" onClick={closeMenu}>About <sup>02</sup></a>
          <a href="#stack" onClick={closeMenu}>Stack <sup>03</sup></a>
          <a href="#contact" onClick={closeMenu}>Contact <sup>04</sup></a>
          <a className="nav-resume" href={publicAsset("Omkar-Kadam-Resume.pdf")} target="_blank" rel="noreferrer">Resume <Download size={14}/></a>
        </nav>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero shell">
        <div className="hero-meta">
          <span><i className="availability-dot"/> OPEN TO INTERNSHIPS & PROJECTS</span>
          <span className="meta-right">VITA, MAHARASHTRA, INDIA <MapPin size={12}/></span>
        </div>
        <div className="hero-layout">
          <div className="hero-main">
            <div className="hero-kicker"><span className="kicker-line"/> A DEVELOPER WHO BUILDS WITH PURPOSE</div>
            <h1>Ideas into<br/><span className="hero-outline">intelligent</span><br/><span className="hero-orange">experiences<span className="hero-star">✳</span></span></h1>
            <div className="hero-foot">
              <p>I'm <strong>Omkar</strong> — an AI & Machine Learning Developer building AI-driven applications, practical tools, and thoughtful digital experiences.</p>
              <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDown size={21}/></a>
            </div>
          </div>
          <aside className="hero-side hero-portrait-side">
            <div className="portrait-frame">
              <span className="portrait-index">OMKAR / 2026</span>
              <img src={publicAsset("omkar-portrait.jpeg")} alt="Omkar Kadam portrait" />
              <span className="portrait-stamp">AI <b>✳</b> ML<br/>DEVELOPER</span>
            </div>
            <div className="side-note"><span>01—03</span><p>Curious mind.<br/>Builder's mindset.</p></div>
            <span className="portrait-orbit-mark">✳</span>
          </aside>
        </div>
        <div className="hero-bottomline">
          <span>SCROLL TO EXPLORE <ArrowDown size={13}/></span>
          <span className="hero-bottom-center">PYTHON <b>✳</b> GEN AI <b>✳</b> WEB APPS</span>
          <span>PORTFOLIO / 2026</span>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell intro-inner">
          <span className="eyebrow">THE SHORT VERSION</span>
          <p>I like building at the point where <em>useful technology</em> meets <em>real-world problems.</em></p>
          <span className="intro-mark">↘</span>
        </div>
      </section>

      <section className="work-section shell section-pad" id="work">
        <div className="section-top">
          <div><span className="eyebrow">01 / SELECTED PROJECTS</span><h2>Proof of <em>curiosity.</em></h2></div>
          <p>Ideas explored through code, AI, and product thinking. Each project is a step toward building technology that feels useful.</p>
        </div>
        <div className="filter-bar" aria-label="Filter projects">
          <span>FILTER BY</span>
          {["ALL", "AI / GENAI", "PRODUCT"].map(item => (
            <button key={item} className={filter === item ? "filter-active" : ""} onClick={() => setFilter(item)}>{item}</button>
          ))}
          <span className="filter-count">{filteredProjects.length.toString().padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.id}>
              <button className="project-open" onClick={() => setSelected(project)} aria-label={`Read about ${project.title}`}>
                <div className="project-art-wrap"><ProjectArtwork kind={project.visual}/><span className="open-project"><ArrowUpRight size={18}/></span></div>
                <div className="project-card-content">
                  <div className="project-card-meta"><span>{project.id} / {project.type}</span><span>↗</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
                </div>
              </button>
            </article>
          ))}
        </div>
        <div className="projects-foot"><span>SELECTED WORK — A CONTINUOUSLY GROWING COLLECTION</span><span>MORE EXPERIMENTS IN PROGRESS <Sparkles size={13}/></span></div>
      </section>

      <section className="about-section" id="about">
        <div className="shell about-layout section-pad">
          <div className="about-heading"><span className="eyebrow">02 / THE PERSON BEHIND THE BUILDS</span><h2>Not just<br/>making things.<br/><em>Making them<br/>make sense.</em></h2><div className="duo-scene"><div className="duo-arch" aria-hidden="true"/><span className="duo-star" aria-hidden="true">✳</span><img className="duo-person" src={publicAsset("Smiling Man in Sage Shirt.png")} alt="Omkar standing in a light shirt"/><img className="duo-robot" src={publicAsset("support-robot.png")} alt="" aria-hidden="true"/><span className="duo-bubble">Let's build!</span><span className="duo-label">OUTSIDE THE CODE</span></div></div>
          <div className="about-copy">
            <div className="about-statement">A little about me<span>.</span></div>
            <p className="about-lead">I'm a B.Tech student in Artificial Intelligence and Machine Learning at Dr. Babasaheb Ambedkar Technological University, Lonere.</p>
            <p>My work spans AI-driven applications, custom text classifiers, and web solutions. I enjoy taking a project end to end — understanding the problem, shaping the experience, and connecting the right models, APIs, and tools behind it.</p>
            <p>I'm especially interested in Generative AI, NLP, computer vision, and building products that make complex technology easier to use.</p>
            <div className="education-card"><div className="edu-icon"><GraduationCap size={20}/></div><div><span>EDUCATION / B.TECH</span><strong>Artificial Intelligence & Machine Learning</strong><small>Dr. Babasaheb Ambedkar Technological University, Lonere</small></div><b>7.20<small>/ 10 CGPA</small></b></div>
            <a className="inline-link" href={publicAsset("Omkar-Kadam-Resume.pdf")} target="_blank" rel="noreferrer">View my resume <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="stack-section shell section-pad" id="stack">
        <div className="section-top">
          <div><span className="eyebrow">03 / THE TOOLBOX</span><h2>What I work <em>with.</em></h2></div>
          <p>Tools and technologies I use to explore ideas, develop applications, and bring AI capabilities into products.</p>
        </div>
        <div className="stack-layout">
          <div className="stack-intro"><div className="stack-symbol"><Command size={34}/></div><span>MY CURRENT TOOLKIT</span><p>Learning is part of the build. This toolkit keeps evolving with every project.</p></div>
          <div className="stack-groups">
            {skillGroups.map((group, i) => {
              const Icon = group.icon;
              return <div className="stack-row" key={group.title}><div className="stack-group-title"><span>0{i + 1}</span><Icon size={19}/><div><strong>{group.title}</strong><small>{group.subtitle}</small></div></div><div className="stack-chips">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>;
            })}
          </div>
        </div>
        <div className="cert-section">
          <div className="cert-heading"><span className="eyebrow">LEARNING MILESTONES</span><span>03 CERTIFICATIONS</span></div>
          <div className="cert-list">
            <div><Award size={17}/><span><strong>Google Cloud Career Launchpad — GenAI</strong><small>Google Cloud · 29 Mar 2026</small></span><b>01</b></div>
            <div><Award size={17}/><span><strong>Data Analytics Job Simulation</strong><small>Deloitte · Issued by Forage · Oct 2025</small></span><b>02</b></div>
            <div><Award size={17}/><span><strong>Python and Data Analytics — Domain</strong><small>21 Jul – 21 Aug 2025</small></span><b>03</b></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <div className="contact-top"><span className="eyebrow">04 / LET'S CONNECT</span><span className="contact-coord">18° / 73° — INDIA</span></div>
          <h2>Have a problem<br/>worth <em>solving?</em></h2>
          <div className="contact-bottom"><p>I'm open to internships, freelance collaborations, and opportunities to build meaningful products with curious people.</p><div className="contact-ctas"><a className="contact-email" href="mailto:ok125837@gmail.com">Let's talk <ArrowUpRight size={20}/></a><button className="copy-email" onClick={copyEmail}>{emailCopied ? <Check size={15}/> : <Mail size={15}/>} {emailCopied ? "COPIED" : "COPY EMAIL"}</button></div></div>
          <div className="contact-decoration">✳</div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="identity footer-identity" href="#top"><span className="identity-symbol">O<span>K</span></span><span className="identity-name">OMKAR KADAM<small>BUILT WITH CURIOSITY.</small></span></a>
        <div className="footer-socials">
          <a href="https://github.com/Omkarniwaskadam" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href="https://linkedin.com/in/omkar-kadam-393876316" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <a href="mailto:ok125837@gmail.com" aria-label="Email"><Mail size={17}/></a>
        </div>
        <span className="footer-copy">© 2026 OMKAR KADAM <span>•</span> MADE IN BHARAT</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button>
            <span className="eyebrow">PROJECT FILE / {selected.id}</span>
            <h2 id="modal-title">{selected.title}</h2>
            <span className="modal-type">{selected.type}</span>
            <div className="modal-block"><span>THE PROBLEM SPACE</span><p>{selected.challenge}</p></div>
            <div className="modal-block"><span>WHAT I BUILT</span><p>{selected.build}</p></div>
            <div className="project-tags">{selected.stack.map(s => <span key={s}>{s}</span>)}</div>
            {(selected.repoUrl || selected.liveUrl) && (
              <div className="modal-links" style={{ display: "flex", gap: "16px", marginTop: "20px", flexWrap: "wrap" }}>
                {selected.repoUrl && (
                  <a className="inline-link" href={selected.repoUrl} target="_blank" rel="noreferrer">
                    <Github size={15} /> View Code <ArrowUpRight size={14} />
                  </a>
                )}
                {selected.liveUrl && (
                  <a className="inline-link" href={selected.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} /> Live Demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            )}
            <div className="modal-note">PROJECT OVERVIEW BASED ON CURRENT PORTFOLIO DETAILS <Sparkles size={13}/></div>
          </section>
        </div>
      )}
      {commandOpen && <div className="command-hint" onClick={() => setCommandOpen(false)}><span>QUICK NAVIGATION</span><button onClick={() => {setCommandOpen(false); document.querySelector("#work")?.scrollIntoView({behavior:"smooth"});}}>Explore projects <ArrowRight size={14}/></button><button onClick={() => {setCommandOpen(false); document.querySelector("#contact")?.scrollIntoView({behavior:"smooth"});}}>Contact <ArrowRight size={14}/></button></div>}
      <button className="command-button" aria-label="Quick navigation" onClick={() => setCommandOpen(!commandOpen)}><Command size={17}/></button>
    </main>
  );
}

export default App;
