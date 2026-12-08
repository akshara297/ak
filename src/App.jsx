import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowUpRight, Github, Linkedin, Mail,
  ExternalLink, Menu, X, Sprout, FileText, Library, Cpu,
  Code2, Database, Braces, Layers3, Radio, ChevronRight
} from 'lucide-react'

const profile = {
  name: 'Akshara',
  education: 'B.Tech, Computer Science and Engineering (AI & ML)',
  college: 'G.L. Bajaj Institute of Technology and Management',
  location: 'Greater Noida, India',
  graduation: 'Expected 2029',
  cgpa: '8.2',
  resume: 'https://drive.google.com/file/d/1thzpbM37S3S8LnN593ab-8Wk31Np2zrp/view?usp=drivesdk',
  github: 'https://github.com/akshara297',
  linkedin: 'https://www.linkedin.com/in/akshara-khatri-951101282',
  email: 'akshara.mumma@gmail.com',
}

const skills = [
  { title: 'Programming', icon: Braces, items: ['Python', 'C++', 'JavaScript'] },
  { title: 'AI & Machine Learning', icon: Cpu, items: ['RAG', 'LangChain', 'Ollama (Llama 3.1)', 'Sentence Transformers', 'ChromaDB'] },
  { title: 'Web & Databases', icon: Database, items: ['HTML', 'CSS', 'Flask', 'Streamlit', 'MySQL', 'SQLite'] },
  { title: 'IoT', icon: Radio, items: ['ESP32', 'Arduino IDE (C++)', 'DHT11', 'LDR'] },
  { title: 'Tools & Fundamentals', icon: Layers3, items: ['Git', 'GitHub', 'Render', 'Data Structures & Algorithms'] },
]

const projects = [
  {
    id: 'florasense',
    number: '01',
    title: 'FloraSense: IoT Smart Plant Health Monitoring System',
    short: 'An ESP32-based system that tracks soil moisture, temperature, humidity and light, with a live dashboard and out-of-range alerts.',
    description: 'An ESP32-based system that tracks soil moisture, temperature, humidity and light, with a live dashboard and out-of-range alerts.',
    icon: Sprout,
    tags: ['ESP32', 'C++', 'Flask', 'SQLite', 'HTML/CSS/JS', 'Render'],
    problem: 'Checking plants by hand and watering from guesswork is inconsistent. FloraSense monitors soil moisture, temperature, humidity and light continuously and alerts the user when readings go out of range.',
    solution: 'An ESP32 device measures soil moisture, temperature, humidity and light intensity (soil moisture sensor, DHT11, LDR) and sends readings to a Flask backend. A live dashboard shows real-time values, trends and graphs.',
    architecture: ['Sensors (soil moisture, DHT11, LDR)', 'ESP32 firmware (C++)', 'HTTPS / JSON over Wi-Fi', 'Flask backend', 'SQLite', 'Live dashboard'],
    implementation: [
      'Wrote ESP32 firmware in C++ (Arduino IDE) to send readings over Wi-Fi via HTTPS/JSON.',
      'Stored data in SQLite behind a Flask backend.',
      'Built the dashboard with HTML, CSS and JavaScript: real-time readings, trends and graphs.',
      'Added plant profiles with custom monitoring ranges, automated alerts when readings go out of range, and user account management.',
      'Deployed on Render with a publicly accessible live link.',
    ],
    challenges: 'Sending readings reliably from the ESP32 to the Flask backend over Wi-Fi (HTTPS/JSON), and setting suitable monitoring ranges for different plants.',
    improvements: ['Automatic watering with a pump or relay', 'Mobile notifications', 'Support for more sensors'],
    github: null,
    live: null,
  },
  {
    id: 'rag-pdf',
    number: '02',
    title: 'RAG-Based PDF Q&A Application',
    short: 'Upload PDFs and ask questions answered from the document content, running Llama 3.1 locally with no external API.',
    description: 'A Retrieval-Augmented Generation app: users upload a PDF, the most relevant chunks are retrieved for each question, and a locally run Llama 3.1 answers using that content as context.',
    icon: FileText,
    tags: ['Python', 'LangChain', 'ChromaDB', 'Sentence Transformers', 'Ollama', 'Streamlit'],
    problem: 'Finding an answer inside a long PDF is slow. This app answers questions directly from the document content, with no external API.',
    solution: 'A Retrieval-Augmented Generation app: users upload a PDF, the most relevant chunks are retrieved for each question, and a locally run Llama 3.1 answers using that content as context.',
    architecture: ['PDF upload', 'PyPDF text extraction', 'Chunking', 'Embeddings (all-MiniLM-L6-v2)', 'ChromaDB', 'LangChain retrieval', 'Llama 3.1 via Ollama', 'Streamlit chat'],
    implementation: [
      'Extracted text with PyPDF and split it into chunks.',
      'Created embeddings with all-MiniLM-L6-v2 (Sentence Transformers).',
      'Stored embeddings in ChromaDB and used LangChain to retrieve the most relevant chunks per query.',
      'Ran Llama 3.1 locally via Ollama to generate grounded answers with no external API.',
      'Built an interactive Streamlit interface for uploading documents and chatting with them.',
    ],
    challenges: null,
    improvements: [],
    github: 'https://github.com/akshara297/RAG-based-PDF-Extractor',
    live: null,
  },
  {
    id: 'library',
    number: '03',
    title: 'Library Management System',
    short: 'A web-based application for managing books and members, and issuing and returning books.',
    description: 'A web application with a Flask backend and MySQL database covering core library operations: managing books and members, and issuing and returning books.',
    icon: Library,
    tags: ['Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    problem: 'Tracking books and members in registers, and recording every issue and return by hand, is slow and error-prone.',
    solution: 'A web application with a Flask backend and MySQL database covering core library operations: managing books and members, and issuing and returning books.',
    architecture: ['HTML/CSS/JS frontend', 'Flask backend', 'MySQL database'],
    implementation: [
      'Built the Flask backend and MySQL database.',
      'Designed the relational schema and connected it to the backend for storage and retrieval.',
      'Implemented book and member management, plus issue and return flows.',
      'Developed the frontend with HTML, CSS and JavaScript.',
    ],
    challenges: 'Designing the relational database schema, and keeping book availability consistent when books are issued and returned.',
    improvements: ['Due dates and late-return tracking', 'Search filters', 'Role-based login'],
    github: 'https://github.com/akshara297/Library-Management-System',
    live: null,
  },
]

const experience = [
  {
    title: 'Python for Data Science Summer Internship',
    meta: '2025 · E&ICT Academy, IIT Kanpur',
    detail: 'Built a Quiz Management System as the internship project (project letter issued).',
  },
  {
    title: 'Smart India Hackathon 2026: internal round',
    meta: 'Qualified · PS 26261',
    detail: 'Qualified with ABHIJNAN, an AI system that validates AICTE approval files against regulations and cross-verifies documents with issuing offices.',
  },
  {
    title: 'Open source contributor, GSSoC’26',
    meta: '2026',
    detail: 'Collaborated on pull requests, code reviews and feature additions across community projects.',
  },
  {
    title: 'Technical Team Member, Abhyudaya Club',
    meta: 'College tech club',
    detail: 'Part of the technical team of the Abhyudaya tech club.',
  },
  {
    title: 'Management Team Member, Udyami Cell',
    meta: 'College startup club',
    detail: 'Part of the management team of the Udyami Cell startup club.',
  },
]

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}

function Header({ active, setActive, onHome }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Skills', 'skills'], ['Projects', 'projects'],
    ['Experience', 'experience'], ['Education', 'education'],
  ]
  const go = (id) => {
    setOpen(false)
    setActive(id)
    onHome()
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 40)
  }
  return (
    <header className="site-header">
      <div className="nav-shell">
        <button className="wordmark" onClick={() => go('home')} aria-label="Go to home">AKSHARA<span>.</span></button>
        <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, id]) => (
            <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => go(id)}>{label}</button>
          ))}
          <button className="nav-contact" onClick={() => go('contact')}>Contact <ArrowUpRight size={14}/></button>
        </nav>
        <div className="nav-actions">
          <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Email Akshara"><Mail size={17}/></a>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  )
}

function ProjectVisual({ project }) {
  if (project.id === 'florasense') return (
    <div className="visual visual-flora">
      <div className="visual-top"><span>FLORASENSE / LIVE MONITOR</span><span className="live-dot">● LIVE</span></div>
      <div className="plant-mark"><Sprout size={43} strokeWidth={1.25}/></div>
      <div className="sensor-grid">
        <div><small>SOIL MOISTURE</small><strong>—<i>%</i></strong></div>
        <div><small>TEMPERATURE</small><strong>—<i>°C</i></strong></div>
        <div><small>HUMIDITY</small><strong>—<i>%</i></strong></div>
        <div><small>LIGHT</small><strong>—<i>lx</i></strong></div>
      </div>
      <p className="visual-caption">Dashboard preview · sensor values not populated</p>
    </div>
  )
  if (project.id === 'rag-pdf') return (
    <div className="visual visual-rag">
      <div className="visual-top"><span>DOCUMENT ASSISTANT</span><span className="mini-pill">LOCAL LLM</span></div>
      <div className="chat-file"><FileText size={17}/><span>Uploaded document</span><small>PDF</small></div>
      <div className="chat-bubble user-bubble">What does this document say?</div>
      <div className="chat-bubble ai-bubble"><span className="ai-dot"/> Answer grounded in retrieved document context.<small>Source · Retrieved chunk</small></div>
      <div className="chat-input">Ask a question about your PDF <ArrowUpRight size={14}/></div>
    </div>
  )
  return (
    <div className="visual visual-library">
      <div className="visual-top"><span>LIBRARY / CATALOG</span><span className="mini-pill">BOOKS</span></div>
      <div className="book-row"><div className="book-cover cover-one"/><div className="book-cover cover-two"/><div className="book-cover cover-three"/></div>
      <div className="library-lines"><span/><span/><span/></div>
      <div className="catalog-footer"><span>BOOK MANAGEMENT</span><span>ISSUE / RETURN</span></div>
    </div>
  )
}

function ProjectCard({ project, onOpen }) {
  const Icon = project.icon
  return (
    <motion.article className="project-card" whileHover={{ y: -5 }} transition={{ duration: .22 }}>
      <button className="project-card-main" onClick={() => onOpen(project)} aria-label={`View ${project.title} case study`}>
        <div className="project-visual-wrap"><ProjectVisual project={project}/><span className="project-number">{project.number}</span></div>
        <div className="project-card-copy">
          <div className="project-title-row"><span className="project-icon"><Icon size={17}/></span><h3>{project.title}</h3><ArrowUpRight className="project-arrow" size={18}/></div>
          <p>{project.short}</p>
          <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        </div>
      </button>
      <div className="project-card-links">
        <button onClick={() => onOpen(project)}>View details <ChevronRight size={14}/></button>
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={13}/></a>}
        {!project.github && <span className="link-muted">GitHub link not provided</span>}
        <span className="link-muted">Live demo link not provided</span>
      </div>
    </motion.article>
  )
}

function ProjectDetail({ project, onBack }) {
  const Icon = project.icon
  return (
    <motion.main className="detail-page page-shell" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
      <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to projects</button>
      <div className="detail-hero">
        <span className="eyebrow">PROJECT CASE STUDY / {project.number}</span>
        <div className="detail-title-line"><div className="detail-icon"><Icon size={25}/></div><h1>{project.title}</h1></div>
        <p>{project.description}</p>
        <div className="detail-actions">
          {project.github && <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={15}/></a>}
          <span className="button button-muted">Live demo link not provided</span>
        </div>
      </div>
      <div className="detail-visual"><ProjectVisual project={project}/></div>
      <div className="detail-grid">
        <section className="detail-block"><span className="eyebrow">01 / THE PROBLEM</span><h2>Problem</h2><p>{project.problem}</p></section>
        <section className="detail-block"><span className="eyebrow">02 / THE APPROACH</span><h2>Solution</h2><p>{project.solution}</p></section>
      </div>
      <section className="detail-block architecture-block">
        <span className="eyebrow">03 / SYSTEM FLOW</span><h2>Architecture</h2>
        <div className="architecture-flow">
          {project.architecture.map((step, i) => <div className="architecture-step" key={step}><span>{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong>{i !== project.architecture.length - 1 && <ChevronRight size={16}/>}</div>)}
        </div>
      </section>
      <section className="detail-block">
        <span className="eyebrow">04 / TECHNOLOGY</span><h2>Technologies</h2>
        <div className="tag-list detail-tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      </section>
      <section className="detail-block">
        <span className="eyebrow">05 / BUILD</span><h2>Implementation</h2>
        <ul className="detail-list">{project.implementation.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      {project.challenges && <section className="detail-block"><span className="eyebrow">06 / LEARNINGS</span><h2>Challenges</h2><p>{project.challenges}</p></section>}
      {project.improvements.length > 0 && <section className="detail-block"><span className="eyebrow">07 / NEXT STEPS</span><h2>Future improvements</h2><ul className="detail-list">{project.improvements.map(item => <li key={item}>{item}</li>)}</ul></section>}
      <button className="back-link bottom-back" onClick={onBack}><ArrowLeft size={16}/> Back to projects</button>
    </motion.main>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [active, setActive] = useState('home')
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    if (selectedProject) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [selectedProject])

  useEffect(() => {
    const ids = ['home', 'skills', 'projects', 'experience', 'education', 'contact']
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [selectedProject])

  const goHome = () => {
    setSelectedProject(null)
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 40)
  }

  return (
    <div className="app">
      <Header active={active} setActive={setActive} onHome={() => setSelectedProject(null)}/>
      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail key={selectedProject.id} project={selectedProject} onBack={() => { setSelectedProject(null); setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 60) }}/>
        ) : (
          <motion.main key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section id="home" className="hero page-shell">
              <div className="hero-grid-glow"/>
              <div className="hero-content">
                <div className="hero-kicker"><span className="kicker-line"/> COMPUTER SCIENCE & ENGINEERING / AI & ML</div>
                <h1>Hi, I'm <span>Akshara.</span></h1>
                <p className="hero-statement">Building with <em>AI</em>, software<br className="desktop-break"/> and connected systems.</p>
                <p className="hero-description">B.Tech, Computer Science and Engineering (AI & ML)<br/>{profile.college} · {profile.location}</p>
                <div className="hero-buttons">
                  <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={16}/></a>
                  <a className="button button-outline" href={profile.resume} target="_blank" rel="noreferrer"><FileText size={16}/> Resume</a>
                </div>
                <div className="hero-socials">
                  <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={12}/></a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={12}/></a>
                  <a href={`mailto:${profile.email}`} aria-label="Email Akshara"><Mail size={16}/> Email <ArrowUpRight size={12}/></a>
                </div>
              </div>
              <div className="hero-aside">
                <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
                <div className="hero-monogram">A<span>.</span></div>
                <div className="hero-aside-caption"><span>PORTFOLIO / 2026</span></div>
              </div>
              <a href="#skills" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
            </section>

            <section id="skills" className="section page-shell">
              <SectionHeading eyebrow="01 / TOOLKIT" title="Technical skills" note="Technologies and tools included in my work."/>
              <div className="skills-grid">
                {skills.map((group, index) => {
                  const Icon = group.icon
                  return <motion.article className={`skill-card ${index === 1 ? 'skill-wide' : ''}`} key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .06 }}>
                    <div className="skill-card-top"><span className="skill-icon"><Icon size={18}/></span><span className="eyebrow">0{index + 1}</span></div>
                    <h3>{group.title}</h3>
                    <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                  </motion.article>
                })}
              </div>
            </section>

            <section id="projects" className="section projects-section page-shell">
              <SectionHeading eyebrow="02 / SELECTED WORK" title="Featured projects" note="Open a project for the full case study."/>
              <div className="projects-grid">
                {projects.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject}/>)}
              </div>
            </section>

            <section id="experience" className="section page-shell">
              <SectionHeading eyebrow="03 / EXPERIENCE" title="Experience & achievements" note="Selected experiences and contributions."/>
              <div className="timeline">
                {experience.map((item, i) => <motion.article className="timeline-item" key={item.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .05 }}>
                  <div className="timeline-marker"><span/></div>
                  <div className="timeline-copy"><span className="timeline-index">0{i + 1} / EXPERIENCE</span><h3>{item.title}</h3><span className="timeline-meta">{item.meta}</span><p>{item.detail}</p></div>
                </motion.article>)}
              </div>
            </section>

            <section id="education" className="section education-section page-shell">
              <SectionHeading eyebrow="04 / EDUCATION" title="Education"/>
              <article className="education-card">
                <div className="education-symbol"><Code2 size={25}/></div>
                <div><span className="eyebrow">BACHELOR'S DEGREE</span><h3>{profile.education}</h3><p>{profile.college}</p><span className="education-location">{profile.location}</span></div>
                <div className="education-stats"><div><span>EXPECTED</span><strong>2029</strong></div><div><span>CGPA</span><strong>8.2</strong></div></div>
              </article>
            </section>

            <section id="contact" className="contact-section page-shell">
              <span className="eyebrow">05 / CONTACT</span>
              <h2>Let's connect<span>.</span></h2>
              <p>Find me on GitHub and LinkedIn, or get in touch by email.</p>
              <div className="contact-links">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a>
                <a href={`mailto:${profile.email}`} aria-label="Send email"><Mail size={18}/> <span>Email</span> <ArrowUpRight size={15}/></a>
              </div>
              <a className="button button-primary contact-resume" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16}/></a>
            </section>
          </motion.main>
        )}
      </AnimatePresence>
      <footer className="site-footer page-shell"><a className="wordmark" href="#home">AKSHARA<span>.</span></a><span>© 2026 Akshara</span><a href="#home">Back to top ↑</a></footer>
    </div>
  )
}

export default App