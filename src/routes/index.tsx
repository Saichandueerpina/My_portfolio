import { createFileRoute, Link, stripSearchParams } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, Moon, Sun, X, BrainCircuit, Code2, Layers3, Database, Wrench } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import portrait from "@/assets/reference-portrait.webp.asset.json";
import resume from "@/assets/main-resume.pdf.asset.json";
import { siGithub, siX, siSubstack, siMedium, siReddit, siQuora, siInstagram, siThreads, siGmail, siPython, siLangchain, siLanggraph, siFastapi, siStreamlit, siPostgresql, siGit, siScikitlearn, siTensorflow, siPandas, siNumpy } from "simple-icons";

const nav = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Certifications", "Contact"];
const email = "esaichandu203620@gmail.com";
const github = "https://github.com/Saichandueerpina";
const linkedin = "https://www.linkedin.com/in/sai-chandu203620/";
const contactLinks = [
  { name: "Email", handle: email, href: `mailto:${email}`, icon: Mail },
  { name: "LinkedIn", handle: "sai-chandu203620", href: linkedin, icon: Linkedin },
  { name: "GitHub", handle: "Saichandueerpina", href: github, icon: Github },
];
const social = [
  { name: "LinkedIn", handle: "sai-chandu203620", href: linkedin, brand: "linkedin", path: null },
  { name: "GitHub", handle: "Saichandueerpina", href: github, brand: "github", path: siGithub.path },
  { name: "X", handle: "@ESaiChandu2036", href: "https://x.com/ESaiChandu2036", brand: "x", path: siX.path },
  { name: "Substack", handle: "@saichandueerpina", href: "https://substack.com/@saichandueerpina", brand: "substack", path: siSubstack.path },
  { name: "Medium", handle: "@esaichandu203620", href: "https://medium.com/@esaichandu203620", brand: "medium", path: siMedium.path },
  { name: "Reddit", handle: "u/SaiChanduEerpina", href: "https://www.reddit.com/user/SaiChanduEerpina/", brand: "reddit", path: siReddit.path },
  { name: "Quora", handle: "Sai-Chandu-Eerpina", href: "https://www.quora.com/profile/Sai-Chandu-Eerpina", brand: "quora", path: siQuora.path },
  { name: "Instagram", handle: "@eerpina_saichandu", href: "https://www.instagram.com/eerpina_saichandu/", brand: "instagram", path: siInstagram.path },
  { name: "Threads", handle: "@eerpina_saichandu", href: "https://www.threads.com/@eerpina_saichandu", brand: "threads", path: siThreads.path },
  { name: "Gmail", handle: email, href: `mailto:${email}`, brand: "gmail", path: siGmail.path },
];
const skills = [
  { title: "GenAI", icon: BrainCircuit, description: "Context-aware applications, intelligent agents, and reliable LLM workflows.", tools: ["LangChain", "LangGraph", "LangSmith", "Groq API"], items: ["Large Language Models (LLMs)", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "Advanced RAG", "Chunking Strategies", "Embeddings", "Vector Search", "Semantic Search", "Hybrid Search", "Reranking", "AI Agents", "Tool Calling", "Agentic Workflows", "LLM Evaluation"] },
  { title: "Programming", icon: Code2, description: "The foundations for building and delivering applications.", tools: ["Python", "SQL", "FastAPI", "Streamlit"], items: [] },
  { title: "AI/ML", icon: Layers3, description: "From data exploration to machine learning models.", tools: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy"], items: [] },
  { title: "Databases", icon: Database, description: "Structured data, embeddings, and vector retrieval.", tools: ["PostgreSQL", "ChromaDB"], items: [] },
  { title: "Developer Tools", icon: Wrench, description: "A practical toolkit for everyday development.", tools: ["Git", "GitHub", "VS Code"], items: [] },
];
const technologyPaths: Record<string, string> = { Python: siPython.path, LangChain: siLangchain.path, LangGraph: siLanggraph.path, FastAPI: siFastapi.path, Streamlit: siStreamlit.path, PostgreSQL: siPostgresql.path, Git: siGit.path, GitHub: siGithub.path, "Scikit-learn": siScikitlearn.path, TensorFlow: siTensorflow.path, Pandas: siPandas.path, NumPy: siNumpy.path };
const coreTechnologies = new Set(["Python", "LangChain", "LangGraph", "PostgreSQL"]);
function TechnologyLogo({ name }: { name: string }) {
  const path = technologyPaths[name];
  const Icon = name === "SQL" || name === "ChromaDB" ? Database : name === "LangSmith" || name === "Groq API" ? BrainCircuit : Code2;
  return <span className="technology-logo">{path ? <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={path} fill="currentColor" /></svg> : <Icon size={22} aria-hidden="true" />}</span>;
}
const experience = [
  "Developed AI-powered applications using Python, Large Language Models (LLMs), LangChain, and Retrieval-Augmented Generation (RAG).",
  "Integrated AI APIs and vector databases to build intelligent chatbots and context-aware applications.",
  "Implemented advanced RAG techniques, including hybrid search, reranking, and contextual retrieval to improve response relevance and accuracy.",
  "Developed modular and agentic AI workflows with LangGraph, integrating multiple tools and LLM-based decision-making for intelligent task execution.",
];
const projects = [
  { title: "AI-Based Soil Health Assessment Using Multimodal Data", category: "ai-ml", date: "May 2026", description: "An AI-based soil health assessment system that reads soil images together with environmental parameters to support smart farming.", problem: "Choosing the right crop depends on knowing the soil. This project assesses soil quality and crop suitability from data instead of guesswork, to improve agricultural productivity and sustainability.", features: ["Combines soil images with environmental parameters as multimodal input", "Machine learning models that analyse soil quality and classify soil types", "Crop suitability prediction for smart farming", "CNN soil-type classifier reached 83.3% accuracy, trained on 6,500+ images", "Co-authored and presented as a research paper at ICDAM-2026"], tech: ["Python", "Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"] },
  { title: "Heart Disease Prediction Using ML", category: "ai-ml", date: "May 2025", description: "A machine learning model that predicts heart disease from patient health data to support early detection.", problem: "Early signs of heart disease are easy to miss. This project uses attributes such as age, cholesterol and blood pressure to flag risk sooner.", features: ["Compared Logistic Regression, Random Forest, KNN and Naïve Bayes", "Data preprocessing and model evaluation pipeline", "Achieved 85.2% accuracy using KNN with optimised features"], tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"] },
  { title: "Smartphone Data Analysis", category: "analytics", date: "Dec 2024", description: "Exploratory data analysis on smartphone datasets, studying how price, ratings and features relate to each other.", problem: "Smartphone listings are noisy and hard to compare. This analysis cleans the data and surfaces the key market trends behind price and ratings.", features: ["Data cleaning and outlier detection", "Relationship analysis between price, ratings and features", "Visualisations that highlight key market trends"], tech: ["Python", "Pandas", "NumPy", "Matplotlib", "EDA"] },
  { title: "Sales Data Analysis Using Power BI", category: "analytics", date: "Jan 2023", description: "An interactive Power BI dashboard analysing sales performance across multiple countries and product categories.", problem: "Raw sales records don't show where a business is winning. This dashboard turns them into clear views of regions, products and performance.", features: ["Key metrics for total sales, profit, cost and orders", "Top-performing regions and products identified", "Dynamic visualisations and KPI indicators"], tech: ["Power BI", "Power Query", "Excel", "Data Modeling"] },
];
const education = [
  ["2022 – 2026", "B.Tech, Computer Science and Engineering", "Specialization: Data Science and Machine Learning", "Lovely Professional University", "Punjab, India", "Completed · Class of 2026"],
  ["2020 – 2022", "Intermediate", "", "Sasi Junior College", "Velivennu, Andhra Pradesh", "Completed"],
  ["2019 – 2020", "Secondary Education", "Board of Secondary Education", "Andhra Pradesh Residential School", "Appalarajugudem, Andhra Pradesh", "Completed"],
];
const certificates = [
  ["Jun 2026", "Research", "ICDAM-2026 Presenter & Co-author Certificate", "Awarded for presenting and co-authoring the research paper “AI-Based Soil Health Assessment Using Multimodal Data”.", "ICDAM-2026 · International Conference"],
  ["Jul 2024", "Training", "Java and Data Structures Algorithm", "Completed training program.", "CipherSchools"],
  ["Sep 2024", "Workshop", "Machine Learning and AI Workshop", "Participated in a workshop on Machine Learning and AI.", "IIT Roorkee"],
  ["Mar 2023", "Learning Path", "Started with AI and Machine Learning", "Completed learning path.", "LinkedIn Learning"],
  ["Feb 2023", "Learning Path", "Understanding Cloud Fundamentals", "Completed learning path.", "LinkedIn Learning"],
  ["Dec 2022", "Certification", "Python (Basic) Skill Certification", "Skill certification.", "HackerRank"],
];
const filters = [{ value: "all", label: "All", count: "04" }, { value: "ai-ml", label: "Machine Learning", count: "02" }, { value: "analytics", label: "Data Analysis", count: "02" }];
export const Route = createFileRoute("/")({
  validateSearch: z.object({ project: z.string().default("all").catch("all") }),
  search: { middlewares: [stripSearchParams({ project: "all" })] },
  head: () => ({
    meta: [
      { title: "Sai Chandu Eerpina | GenAI Developer & AI Engineer" },
      { name: "description", content: "Explore Sai Chandu Eerpina’s professional journey, GenAI experience at Ticker Academy, projects, skills and education." },
      { property: "og:title", content: "Sai Chandu Eerpina | GenAI Developer" },
      { property: "og:description", content: "Building intelligent applications with Generative AI, LLMs, RAG and AI agents." },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ]
  }), component: Portfolio,
});
function SectionHeading({ number, label, title, subtitle }: { number: string; label: string; title: string; subtitle?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span>{number}</span><i />{label}</p><h2>{title}</h2>{subtitle && <p className="section-subtitle">{subtitle}</p>}</div>;
}
function Tags({ items }: { items: string[] }) { return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>; }



function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const formData = new FormData(form);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Keep your existing return (...) JSX here, unchanged.


  return (
    <div className="contact-form-wrapper contact-reveal">
      <div className="contact-form-heading">
        <p className="contact-form-label">SEND A MESSAGE</p>
        <h3>Get In Touch</h3>
        <p>
          Have a project in mind or an opportunity to discuss?
          Feel free to reach out.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              disabled={isSubmitting}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
              maxLength={254}
              disabled={isSubmitting}
            />
          </div>

          <div className="contact-field contact-field-full">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              minLength={3}
              maxLength={150}
              disabled={isSubmitting}
            />
          </div>

          <div className="contact-field contact-field-full">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows={6}
              required
              minLength={10}
              maxLength={5000}
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="contact-form-bottom">
          <button
            type="submit"
            className="contact-button contact-button-primary contact-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            {!isSubmitting && <ArrowUpRight size={17} />}
          </button>
        </div>

        <div className="contact-form-status" aria-live="polite">
          {status === "success" && (
            <p className="contact-success">
              ✓ Your message has been sent successfully. Thank you for reaching out!
            </p>
          )}

          {status === "error" && (
            <p className="contact-error">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

function Portfolio() {
  const { project } = Route.useSearch();
  const active = filters.some(f => f.value === project) ? project : "all";
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [contactVisible, setContactVisible] = useState(false);
  useEffect(() => {
    const section = document.getElementById("contact");
    if (!section || !("IntersectionObserver" in window)) {
      setContactVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setContactVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const sections = nav.map(item => document.getElementById(item.toLowerCase()));
    const updateActiveSection = () => {
      let current = "home";
      const scrollOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      for (const section of sections) {
        if (!section) continue;
        const sectionOffset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        if (section.getBoundingClientRect().top <= scrollOffset + sectionOffset + 8) current = section.id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActiveSection(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);
  return <main data-hydrated={hydrated} className={`reference-portfolio ${dark ? "reference-dark" : ""}`}>
    <a className="skip-link" href="#about">Skip to content</a>
    <header className="reference-header"><div className="reference-wrap header-inner">
      <a className="wordmark" href="#home">
        <img
          src="/profile.png"
          alt="Sai Chandu Eerpina"
          className="w-9 h-9 rounded-full object-cover shrink-0"
        />


        <strong>SAI CHANDU EERPINA</strong>
      </a>
      <nav aria-label="Main navigation" className="desktop-navigation">{nav.map(item => <a key={item} aria-current={activeSection === item.toLowerCase() ? "location" : undefined} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
      <div className="header-actions"><button className="icon-button" type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button><a className="button primary header-resume" href={resume.url} download="Sai_Chandu_Resume.pdf"><Download size={14} /> Resume</a><button className="icon-button menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button></div>
    </div>{menuOpen && <nav className="mobile-navigation reference-wrap" aria-label="Mobile navigation">{nav.map(item => <a key={item} aria-current={activeSection === item.toLowerCase() ? "location" : undefined} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav>}</header>
    <section className="reference-wrap intro" id="home"><div className="intro-copy">
      <p className="status-pill"><span /> GenAI Developer Intern · Ticker Academy</p><p className="hello">Hello, I'm</p><h1>Sai Chandu Eerpina</h1><p className="role-line"></p>
      <h2>Building Intelligent Applications<br className="desktop-break" /> with <span>Generative AI.</span></h2>
      <p className="intro-description">I'm passionate about exploring Generative AI and building intelligent applications using Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and AI Agents. I enjoy learning emerging AI technologies, experimenting with new ideas, and turning them into practical AI-powered solutions.</p>
      <div className="intro-actions"><a className="button primary" href="#projects">Explore My Projects <ArrowDown size={15} /></a><a className="button secondary" href={resume.url} download="Sai_Chandu_Resume.pdf"><Download size={15} /> Download My Resume</a></div>
    </div>
      <div className="portrait-frame">
        <img
          src="/profile.png"
          alt="Sai Chandu"
          width={880}
          height={1100}
          fetchPriority="high"
        />
        <p className="portrait-tagline">
          GenAI Developer <span>|</span> AI Enthusiast
        </p>
      </div>
      <nav className="intro-social" aria-label="Social media links">{social.map(({ name, href, path, handle, brand }) => <a key={name} data-brand={brand} href={href} title={handle} target={name === "Gmail" ? undefined : "_blank"} rel={name === "Gmail" ? undefined : "noopener noreferrer"}><span className="intro-social-icon">{path ? <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={path} fill="currentColor" /></svg> : <Linkedin size={18} aria-hidden="true" />}</span><span>{name}</span></a>)}</nav></section>
    <div className="technology-strip"><ul className="reference-wrap">{["LLMs", "RAG", "AI Agents", "LangChain", "LangGraph", "Python"].map(t => <li key={t}>{t}</li>)}</ul></div>
    <section className="reference-wrap content-section" id="about"><SectionHeading number="01" label="About" title="About My Journey" /><div className="about-grid"><div className="prose"><p>
      I'm Sai Chandu, a Computer Science and Engineering graduate
      specializing in Data Science and Machine Learning. I'm passionate
      about Artificial Intelligence and enjoy building applications
      that turn ideas into practical solutions.
    </p>

      <p>
        I completed my B.Tech at Lovely Professional University, where
        I developed an interest in AI through hands-on projects in
        Machine Learning and Data Analysis. Some of my projects include
        heart disease prediction, smartphone data analysis, and an
        AI-based soil health assessment system. I also co-authored
        and presented research on soil health assessment at ICDAM-2026.
      </p>

      <p>
        My interest in AI has led me to explore Generative AI.
        Currently, I'm a GenAI Developer Intern at Ticker Academy,
        gaining hands-on experience in building AI-powered applications
        using Python, Large Language Models (LLMs), LangChain, and
        LangGraph. I'm particularly interested in Retrieval-Augmented
        Generation (RAG), AI Agents, and intelligent workflows.
      </p>

      <p>
        I believe in learning by building. I'm continuously exploring
        new technologies, improving my skills, and developing practical
        AI solutions that address real-world problems.
      </p></div><dl className="about-facts">{[["Education", "B.Tech, Computer Science and Engineering — Data Science and Machine Learning"], ["University", "Lovely Professional University, 2022 – 2026"], ["Currently", "GenAI Developer Intern at Ticker Academy"], ["Focus", "LLMs, RAG Architectures and AI Agents"]].map(([title, value]) => <div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl></div></section>
    <section className="section-tint" id="skills"><div className="reference-wrap content-section"><SectionHeading number="02" label="Skills" title="Technologies I Work With" subtitle="My toolkit for turning data and ideas into intelligent applications." /><div className="skills-grid">{skills.map(({ title, icon: Icon, description, tools, items }, i) => <article key={title} className={`skill-box ${i === 0 ? "featured-skill" : ""}`}><div className="card-heading"><span className="skill-category-icon"><Icon size={20} aria-hidden="true" /></span><h3>{title}</h3><span className="skill-category-label">{i === 0 ? "Primary focus" : String(i + 1).padStart(2, "0") + " technologies"}</span></div><p className="skill-description">{description}</p><ul className="technology-cards">{tools.map(name => <li key={name} className={coreTechnologies.has(name) ? "core-technology" : ""}><TechnologyLogo name={name} /><span className="technology-name">{name}</span>{coreTechnologies.has(name) && <span className="technology-core">Core</span>}</li>)}</ul>{items.length > 0 && <div className="skill-capabilities"><p>Concepts & capabilities</p><Tags items={items} /></div>}</article>)}</div><p className="skills-footnote"><span /> Core technologies are highlighted throughout my toolkit.</p></div></section>
    <section className="reference-wrap content-section" id="experience"><SectionHeading number="03" label="Experience" title="Professional Experience" /><article className="experience-box"><div className="experience-title"><p className="status-pill"><span /> Currently Working</p><h3>GenAI Developer Intern</h3><p className="company">Ticker Academy</p><p className="date">August 2026 – Present</p><Tags items={["Python", "LLMs", "LangChain", "RAG", "LangGraph", "Vector Databases"]} /></div><ol className="experience-list">{experience.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, "0")}</span><p>{item}</p></li>)}</ol></article></section>
    <section className="section-tint" id="projects"><div className="reference-wrap content-section"><SectionHeading number="04" label="Projects" title="Selected Projects" subtitle="Some of the applications and intelligent solutions I've explored and developed." /><div className="project-filters" aria-label="Filter projects">{filters.map(f => <Link key={f.value} to="/" search={prev => ({ ...prev, project: f.value })} hash="projects" resetScroll={false} className={active === f.value ? "active" : ""} aria-current={active === f.value ? "true" : undefined}>{f.label}<span>{f.count}</span></Link>)}</div><div className="projects-grid">{projects.map((p, i) => (active === "all" || p.category === active) && <article key={p.title} className="reference-project"><p className="project-meta"><span>{String(i + 1).padStart(2, "0")}</span>{p.category === "ai-ml" ? "Machine Learning" : "Data Analysis"}<b>·</b>{p.date}</p><h3>{p.title}</h3><p>{p.description}</p><h4>Problem</h4><p>{p.problem}</p><h4>Key features</h4><ul className="feature-list">{p.features.map(f => <li key={f}>{f}</li>)}</ul><Tags items={p.tech} /></article>)}</div><p className="more-work">More of my work lives on <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></p></div></section>
    <section className="reference-wrap content-section" id="education"><SectionHeading number="05" label="Education" title="Education" /><ol className="education-list">{education.map(([period, title, focus, institution, location, result]) => <li key={title}><p className="date">{period}</p><div><h3>{title}</h3>{focus && <p>{focus}</p>}<p className="institution">{institution}</p><p>{location}</p></div><span className="completion">{result}</span></li>)}</ol></section>
    <section className="section-tint" id="certifications"><div className="reference-wrap content-section"><SectionHeading number="06" label="Certifications" title="Certifications & Continuous Learning" /><div className="certification-grid">{certificates.map(([date, type, title, detail, issuer]) => <article key={title}><div className="certificate-meta"><span>{date}</span><span>{type}</span></div><h3>{title}</h3><p>{detail}</p><p className="issuer">{issuer}</p></article>)}</div></div></section>
    <section className="online-section" id="online" aria-labelledby="online-title"><div className="reference-wrap content-section"><div className="section-heading"><p className="eyebrow"><span>07</span><i />ONLINE</p><h2 id="online-title">Find Me Across the Internet</h2><p className="section-subtitle">Connect with me, explore my technical work, and follow my journey in Generative AI.</p></div><div className="online-grid">{social.map(({ name, handle, href, brand, path }) => <a className={`online-link online-${brand}`} key={name} href={href} aria-label={name} aria-describedby={`online-${brand}-handle`} target={name === "Gmail" ? undefined : "_blank"} rel={name === "Gmail" ? undefined : "noopener noreferrer"}><span className="online-icon">{path ? <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={path} fill="currentColor" /></svg> : <Linkedin aria-hidden="true" size={28} />}</span><span className="online-name">{name}<ArrowUpRight size={12} aria-hidden="true" /></span><span className="online-tooltip" role="tooltip" id={`online-${brand}-handle`}>{handle}</span></a>)}</div></div></section>

    <section
      className={`contact-section ${contactVisible ? "contact-visible" : ""}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="reference-wrap content-section contact-content">

        <div className="section-heading contact-heading contact-reveal">
          <p className="eyebrow">
            <span>08</span>
            <i />
            Contact
          </p>

          <h2 id="contact-title">Let's Connect</h2>

          <p className="section-subtitle">
            Have an idea? Let's build something intelligent together.
          </p>

          <p className="contact-description">
            I'm always open to discussing Generative AI, AI-powered
            applications, interesting projects, and opportunities to collaborate.
          </p>
        </div>

        <div className="contact-cards contact-icons">
          {contactLinks.map(({ name, handle, href, icon: Icon }) => (
            <a
              className="contact-card contact-icon-link contact-reveal"
              href={href}
              key={name}
              aria-label={`${name}: ${handle}`}
              target={name === "Email" ? undefined : "_blank"}
              rel={name === "Email" ? undefined : "noopener noreferrer"}
            >
              <span className="contact-card-icon">
                <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <ContactForm />

        <div className="contact-cta contact-reveal">
          <div className="contact-cta-copy">
            <p className="contact-availability">
              <span aria-hidden="true" />
              Open to Opportunities &amp; Collaboration
            </p>

            <h3>Have a project in mind?</h3>

            <p>
              Let's turn your ideas into impactful AI solutions.
              I'm always excited to connect, learn, and build.
            </p>
          </div>

          <div className="contact-cta-actions">
            <a
              className="contact-button contact-button-primary"
              href={`mailto:${email}`}
            >
              <Mail size={17} aria-hidden="true" />
              Let's Talk
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              className="contact-button contact-button-secondary"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              View GitHub
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>
    </section>

    <footer className="reference-wrap reference-footer"><p>© {new Date().getFullYear()} Sai Chandu Eerpina</p><p>GenAI Developer · Building with purpose.</p><a href="#home">Back to top ↑</a></footer>
  </main>;
}
