import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown, ArrowLeft, ArrowUpRight, Check,
Code2, ExternalLink, Github, Instagram, Layers3, Linkedin, Mail, Menu,
  Palette, ShieldCheck, Sparkles, X, Zap
} from 'lucide-react';

type Project = {
  id: string; number: string; title: string; subtitle: string; category: string;
  year: string; role: string; image: string; imageAlt: string; featured?: boolean;
  summary: string; challenge: string; contribution: string[]; deliverables: string[];
  notes?: string; tags: string[]; confidentiality?: string;
};

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

const projectLinks: Record<string, { label: string; href: string }[]> = {
    tsugi: [
    { label: 'Try live demo', href: 'https://gegendo.github.io/tsugi-demo/' },
  ],
    healthcare: [
    { label: 'Try live demo', href: 'https://gegendo.github.io/healthcare-demo/' },
  ],
  postura: [
    { label: 'Instagram @posturastudio.id', href: 'https://www.instagram.com/posturastudio.id/' },
  ],
  amdocs: [
    { label: 'Telco Sense prototype', href: 'https://www.figma.com/proto/aEryV9QkzyBHpQkDXsRjBD/TELCO-SENSE-%7C-AMDOCS?node-id=2301-1432&p=f&t=gw2d0MX5K601Wjjt-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2301%3A1432' },
    { label: 'PN360 prototype', href: 'https://www.figma.com/proto/aEryV9QkzyBHpQkDXsRjBD/TELCO-SENSE-%7C-AMDOCS?node-id=1072-419&starting-point-node-id=1072%3A419&scaling=contain&content-scaling=fixed&t=zubseH98bHRKjBlL-1' },
  ],
  baroe: [
    { label: 'BAROE prototype', href: 'https://www.figma.com/proto/UX7zKM7aS1d2M46I8GqeEw/INSPACE-2024?t=N6JYbME5Zk0YqQLQ-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=370-3243&starting-point-node-id=370%3A3243' },
  ],
  'mss-web': [
    { label: 'Website UI prototype', href: 'https://www.figma.com/proto/Kuns1SLW0ejhlK0mbwvng7/pitch-deck-mss?t=MtxIUBQZIkOOiEes-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&node-id=6-101' },
  ],
  'mss-social': [
    { label: 'Instagram', href: 'https://www.instagram.com/mitrasamudrasejati.id/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@mitrasamudrasejati' },
  ],
};
const projects: Project[] = [
  {
    id: 'tsugi', number: '01', title: 'TSUGI', subtitle: 'Factory intelligence, made accessible.',
    category: 'AI · Full-stack development', year: '2026 — Present', role: 'Full-Stack Developer & AI Implementation',
    image: asset('images/covers/cover-tsugi.svg'), imageAlt: 'Sanitized conceptual dashboard illustration for TSUGI', featured: true,
    summary: 'An internal factory intelligence platform that brings operational information into one place and makes it easier for teams to retrieve and understand through AI-assisted workflows.',
    challenge: 'Operational information was spread across datasets and business functions. The opportunity was to make relevant factory information easier to access without asking teams to navigate multiple sources manually.',
    contribution: [
      'Owned the application development end-to-end, working across frontend and backend as the primary full-stack developer.',
      'Built AI-assisted workflows for retrieving and exploring production, maintenance, downtime, rejection, and marketing information.',
      'Developed application APIs, authentication flows, database integration, and PDF reporting capabilities.',
      'Worked with internal stakeholders to shape the platform around real operational information needs.'
    ],
    deliverables: ['Full-stack application', 'AI-assisted information retrieval', 'API & database integration', 'Authentication', 'PDF reporting'],
    notes: 'Public portfolio visuals are illustrative and sanitized. Operational records, internal identifiers, and confidential factory information are not displayed.',
    tags: ['AI integration', 'Full-stack', 'API development', 'Database', 'Business process']
  },
  {
    id: 'healthcare', number: '02', title: 'Healthcare Consulting Platform', subtitle: 'A digital experience for healthcare advisory services.',
    category: 'Collaborative project · Product development', year: '2026', role: 'Collaborative project contribution',
    image: asset('images/covers/cover-healthcare.svg'), imageAlt: 'Illustrative hospital operations and workflow diagram', featured: true,
    summary: 'A web platform concept for a healthcare consulting practice, bringing service information, organizational structures, educational resources, and consultation pathways into a single digital experience.',
    challenge: 'Healthcare advisory services can involve complex organizational and operational topics. The platform concept organizes those topics into a clearer experience for prospective clients and healthcare stakeholders.',
    contribution: [
      'Contributed as part of a collaborative effort to shape and build the platform experience.',
      'Worked with a modular website structure covering organization mapping, advisory services, educational resources, case-study presentation, and consultation inquiry.',
      'Helped translate a broad consulting offering into navigable sections and interactive website components.'
    ],
    deliverables: ['Interactive organization map', 'Consulting service catalogue', 'E-book library interface', 'Case-study presentation layout', 'Consultation inquiry flow'],
    notes: 'This showcase describes the platform build, not verified consulting outcomes. The original demo includes illustrative consultant details, sample metrics, and sample case studies; these are excluded from this portfolio presentation.',
    tags: ['React', 'TypeScript', 'Product structure', 'UI implementation', 'Healthcare']
  },
  {
    id: 'amdocs', number: '03', title: 'amAIz & PN360', subtitle: 'Enterprise product interfaces for complex workflows.',
    category: 'Enterprise · UI/UX design', year: '2024 — 2025', role: 'UI/UX Designer · Contract via First Point Group',
    image: asset('images/covers/cover-amdocs.svg'), imageAlt: 'Selected interface work from the amAIz and PN360 portfolio spread',
    summary: 'UI/UX design contributions for amAIz and PN360, two applications under development during the engagement at Amdocs.',
    challenge: 'The work involved translating product requirements into interfaces that make information and workflows easier to navigate in an enterprise product environment.',
    contribution: [
      'Created interface designs, wireframes, and prototypes based on product requirements and design direction.',
      'Contributed to visual hierarchy, interaction patterns, and usability across application views.',
      'Collaborated with project stakeholders and development teams during the product design process.'
    ],
    deliverables: ['Wireframes', 'UI concepts', 'High-fidelity interface design', 'Prototypes'],
    notes: 'Selected visuals are drawn from the earlier portfolio presentation. Any confidential product information should be reviewed and masked before public release.',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Enterprise software']
  },
  {
    id: 'baroe', number: '04', title: 'BAROE', subtitle: 'Bandung Road Optimized for Everyone.',
    category: 'Product design · Competition', year: '2024', role: 'Main UI/UX Designer',
    image: asset('images/covers/cover-baroe.svg'), imageAlt: 'BAROE public transportation mobile app interface concepts',
    summary: 'A business and application concept proposing a technology-enabled way to connect Bandung’s angkot transportation system with a more accessible digital experience.',
    challenge: 'Public transportation information can feel fragmented. BAROE explored how a unified digital touchpoint could help people discover routes, transport options, and trip information.',
    contribution: [
      'Served as the main UI/UX Designer for the application concept.',
      'Contributed to shaping the business idea and its proposed user experience.',
      'Designed the app interface and key user-facing flows for the competition submission.'
    ],
    deliverables: ['Product concept', 'Mobile UI', 'User flows', 'Competition presentation'],
    notes: 'BAROE was a competition concept, not a launched transportation service. The project advanced to the semi-final round of INSPACE 2024, organized by Institut Teknologi Kalimantan (ITK).',
    tags: ['Figma', 'UI/UX', 'Product thinking', 'Mobility']
  },
  {
    id: 'mss-web', number: '05', title: 'MSS Corporate Website', subtitle: 'A clearer digital presence for a maritime services company.',
    category: 'Web · Interface design', year: '2024', role: 'Website UI Designer',
    image: asset('images/covers/cover-mss-web.svg'), imageAlt: 'PT Mitra Samudra Sejati corporate website interface concept',
    summary: 'A corporate website interface concept for PT Mitra Samudra Sejati, organizing company information, services, contact details, and project documentation.',
    challenge: 'The company needed a more structured digital presentation for its profile, service offering, and supporting information.',
    contribution: [
      'Developed the initial interface direction and page layouts for the company profile website.',
      'Explored navigation and content hierarchy for company information, services, and contact details.',
      'Prepared visual components to support a consistent corporate digital identity.'
    ],
    deliverables: ['Website layout', 'Page interface concepts', 'Visual direction'],
    tags: ['Figma', 'Web design', 'Information architecture']
  },
  {
    id: 'weldmaster', number: '06', title: 'WeldMaster', subtitle: 'An interface concept for IoT-enabled factory automation.',
    category: 'UI/UX · Academic project', year: '2023 — 2024', role: 'UI Designer · Loop Team',
    image: asset('images/covers/cover-weldmaster.svg'), imageAlt: 'WeldMaster industrial automation mobile interface concept',
    summary: 'A user interface concept for an IoT-based factory automation application, developed as part of a User Experience course assignment with Loop Team.',
    challenge: 'The concept explored how industrial automation tasks could be presented through a simple interface for users working with production equipment.',
    contribution: [
      'Prepared the application interface concept with a focus on clarity and ease of use.',
      'Explored mobile screens for onboarding, device overview, and operational controls.',
      'Worked with Loop Team as part of the course project.'
    ],
    deliverables: ['Mobile UI concept', 'Screen layouts', 'Interface exploration'],
    tags: ['Figma', 'UI/UX', 'IoT concept', 'Industrial interface']
  },
  {
    id: 'hmit', number: '07', title: 'HMIT Profile Website', subtitle: 'A digital home for the Information Technology student association.',
    category: 'Web · Interface design', year: '2023 — 2024', role: 'Web Interface Designer',
    image: asset('images/covers/cover-hmit.svg'), imageAlt: 'HMIT student association profile website interface',
    summary: 'A website interface concept for HMIT, presenting the organization, its vision and mission, cabinet structure, and key information for visitors.',
    challenge: 'The organization needed a web presence that could communicate its identity and institutional information in a more approachable format.',
    contribution: [
      'Designed the website interface and information presentation.',
      'Explored a modern visual direction and straightforward navigation.',
      'Aligned the interface with HMIT’s organizational identity.'
    ],
    deliverables: ['Website UI', 'Information hierarchy', 'Visual direction'],
    tags: ['Figma', 'Canva', 'Web design', 'Student organization']
  },
  {
    id: 'mss-social', number: '08', title: 'MSS Social Media', subtitle: 'Visual communication across company channels.',
    category: 'Graphic design · Content', year: '2024', role: 'Social media design contribution',
    image: asset('images/covers/cover-mss-social.svg'), imageAlt: 'Maritime company social media graphic design collection',
    summary: 'A selection of social media and digital content designs created for PT Mitra Samudra Sejati, covering service highlights and company communications.',
    challenge: 'The content needed to communicate maritime services and company activities while remaining consistent with the company’s visual identity.',
    contribution: [
      'Created visual assets for social media content and company communication.',
      'Worked with layouts, imagery, and typography to present service information clearly.'
    ],
    deliverables: ['Social media graphics', 'Content visuals', 'Campaign layout explorations'],
    tags: ['Adobe Illustrator', 'Canva', 'Visual communication']
  },
    {
    id: 'postura', number: '09', title: 'Postura Pilates Studio', subtitle: 'Social media, content, and brand presence for a pilates studio.',
    category: 'Social media · Content & branding', year: 'Oct 2026 — Present', role: 'Social Media Specialist · Freelance',
    image: asset('images/covers/cover-postura.svg'), imageAlt: 'Postura Pilates Studio social media and content work',
    summary: 'Ongoing freelance work as the social media specialist for Postura Pilates Studio, covering content strategy, production, community management, and branding across the studio’s Instagram presence.',
    challenge: 'A studio brand needs consistent, recognizable content and active community engagement to communicate its identity and services on social media.',
    contribution: [
      'Planned and managed the content calendar, content plan, and posting schedule.',
      'Produced feed and reels content end-to-end, covering photography, videography, and editing.',
      'Wrote captions and handled copywriting to keep the studio’s voice consistent.',
      'Managed community interactions and direct messages, and ran Meta/Instagram ads.',
      'Prepared monthly insight reports and shaped brand direction as the studio’s branding specialist.'
    ],
    deliverables: ['Feed & reels content', 'Caption copywriting', 'Content calendar', 'Photo & video production', 'Meta/IG Ads', 'Monthly insight reports', 'Brand direction'],
    notes: 'Ongoing freelance engagement. Performance results are not included in this presentation.',
    tags: ['Social media', 'Content production', 'Branding', 'Canva', 'CapCut', 'Adobe Illustrator', 'Instagram Insights']
  }
];

const experience = [
  { period: 'Aug 2026 — Present', role: 'AI & Business Process Officer', company: 'PT Tansri Gani', detail: 'Developing internal digital solutions and applying AI to operational workflows. Primary full-stack developer for TSUGI, an internal factory intelligence platform.' },
  { period: 'Sep 2024 — May 2025', role: 'UI/UX Designer · Contract via First Point Group', company: 'Amdocs', detail: 'Contributed UI/UX design work for amAIz and PN360, collaborating with project stakeholders and development teams.' },
  { period: 'May 2024 — Present', role: 'UI/UX Designer · Project-based', company: 'HYPNOZ Creative Agency Group', detail: 'Part of a creative group. Recent portfolio work includes BAROE for INSPACE 2024; new client projects have not been active recently.' },
  { period: 'Jul 2024 — Aug 2024', role: 'IT Development Intern', company: 'PT Mitra Samudra Sejati', detail: 'Contributed to the initial UI concept for the company profile website and explored its digital interface direction.' },
  { period: 'Mar 2023 — Feb 2025', role: 'Student Organization Leadership', company: 'HMIT · Telkom University', detail: 'Served as Head of Student Affairs Division (Mar 2023 — Jan 2024), followed by Head of Internal Department (Feb 2024 — Feb 2025).' }
];

const nav = [ ['Work', 'work'], ['About', 'about'], ['Experience', 'experience'], ['Contact', 'contact'] ] as const;

function App() {
  const [active, setActive] = useState('work');
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'ganendrazefanyapatty@gmail.com';
  const filters = ['All', 'AI & Development', 'UI/UX', 'Visual Design'];
  const filteredProjects = useMemo(() => projects.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'AI & Development') return ['tsugi', 'healthcare'].includes(p.id);
    if (filter === 'UI/UX') return ['amdocs', 'baroe', 'mss-web', 'weldmaster', 'hmit'].includes(p.id);
    return ['mss-social', 'postura'].includes(p.id);
  }), [filter]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    ['work', 'about', 'experience', 'contact'].forEach((id) => {
      const el = document.getElementById(id); if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <span className="brand-mark">G.</span><span>GANENDRA PATTY</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => goTo(id)}>{label}</button>)}
        </nav>
        <a className="top-cta" href={`mailto:${email}`}>Let’s talk <ArrowUpRight size={15}/></a>
        <button className="mobile-menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{nav.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}<ArrowUpRight size={16}/></button>)}</motion.div>}</AnimatePresence>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> PORTFOLIO / SELECTED WORK <span className="eyebrow-year">2026 / 27</span></div>
            <h1>Building ideas<br/>into <em>useful experiences.</em></h1>
            <p className="hero-lede">I work across technology, product development, and design, turning business needs and early ideas into practical digital experiences.</p>
            <div className="hero-actions"><button className="button button-light" onClick={() => goTo('work')}>Explore selected work <ArrowDown size={16}/></button><a className="button button-quiet" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={16}/></a></div>
            <div className="hero-meta"><span>AI & BUSINESS TECHNOLOGY</span><i/> <span>FULL-STACK DEVELOPMENT</span><i/> <span>UI/UX DESIGN</span></div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame"><img src={asset('images/ganendra-hero.jpg')} alt="Ganendra Zefanya Patty"/><div className="portrait-caption"><span>TECHNOLOGY × PRODUCT × DESIGN</span><strong>Ganendra Zefanya Patty</strong><small>Information Technology · S.Kom.</small></div></div>
            <div className="floating-note"><span className="note-icon"><Sparkles size={16}/></span><div><small>MY WORKING PRINCIPLE</small><strong>Understand it. Build it. Make it useful.</strong></div></div>
            <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>01 — 04</span></div>
        </section>

        <section id="work" className="work-section section-wrap section-space">
          <div className="section-heading"><div><span className="section-kicker">01 / SELECTED WORK</span><h2>Projects with a point<br/>of <em>view.</em></h2></div><p>A selection of product, development, and design work. Each project reflects a different way of turning a problem into a considered experience.</p></div>
          <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} className={filter === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(item)}>{item}</button>)}<span className="project-count">{filteredProjects.length.toString().padStart(2, '0')} PROJECTS</span></div>
          <div className="project-grid">
            {filteredProjects.map((project, index) => <motion.button layout key={project.id} className={`project-card ${project.featured ? 'featured-card' : ''}`} onClick={() => setSelected(project)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .45, delay: Math.min(index * .05, .2) }}>
              <div className="project-image-wrap"><img src={project.image} alt={project.imageAlt} loading="lazy"/><span className="project-number">{project.number}</span><span className="project-open"><ArrowUpRight size={18}/></span>{project.id === 'tsugi' && <span className="image-stamp">SANITIZED VIEW</span>}</div>
              <div className="project-card-copy"><div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.subtitle}</p><div className="tag-line">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            </motion.button>)}
          </div>
        </section>

        <section id="about" className="about-section section-wrap section-space">
          <div className="section-heading"><div><span className="section-kicker">02 / ABOUT</span><h2>A builder with<br/>a <em>design lens.</em></h2></div><p>My background in Information Technology gives me a technical foundation. Working in design and business environments has taught me to look beyond the interface and understand the systems around it.</p></div>
          <div className="about-grid">
            <div className="about-statement"><span className="large-quote">“</span><p>I’m interested in the space where <strong>technology solves real problems</strong>, product thinking gives ideas direction, and design makes the result easier to understand and use.</p><span className="signature-line">GANENDRA ZEFANYA PATTY</span></div>
            <div className="capability-list">
              <div className="capability-item"><span className="cap-icon"><Code2/></span><div><h3>Build</h3><p>Full-stack application development, API integration, AI-enabled workflows, and practical digital tools.</p></div><span className="cap-index">01</span></div>
              <div className="capability-item"><span className="cap-icon"><Layers3/></span><div><h3>Shape</h3><p>Product structure, information architecture, user flows, and translating business needs into features.</p></div><span className="cap-index">02</span></div>
              <div className="capability-item"><span className="cap-icon"><Palette/></span><div><h3>Design</h3><p>UI/UX design, visual systems, wireframes, prototypes, and clear interface communication.</p></div><span className="cap-index">03</span></div>
            </div>
          </div>
          <div className="education-strip"><div><span>EDUCATION</span><strong>Telkom University</strong><small>Bachelor of Information Technology · Sarjana Komputer (S.Kom.)</small></div><div className="education-year">2025</div></div>
        </section>

        <section id="experience" className="experience-section section-wrap section-space">
          <div className="section-heading"><div><span className="section-kicker">03 / TRACK RECORD</span><h2>Where I’ve<br/><em>contributed.</em></h2></div><p>Professional experience, project-based work, and organizational leadership that shaped how I approach people, products, and delivery.</p></div>
          <div className="timeline">{experience.map((item, index) => <motion.div className="timeline-row" key={`${item.company}-${item.period}`} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .4, delay: index * .06 }}><div className="timeline-period">{item.period}</div><div className="timeline-marker"><span/></div><div className="timeline-content"><div className="timeline-company">{item.company}</div><h3>{item.role}</h3><p>{item.detail}</p></div></motion.div>)}</div>
          <div className="experience-note"><ShieldCheck size={17}/><span>Project descriptions distinguish between professional responsibilities, collaborative work, and concept projects.</span></div>
        </section>

        <section className="principles-section section-wrap section-space">
          <div className="principle-top"><span className="section-kicker">A NOTE ON HOW I WORK</span><Zap size={20}/></div>
          <h2>Curiosity is useful.<br/><em>Execution makes it real.</em></h2>
          <p>I like learning across disciplines, but I value the moment an idea becomes something people can actually use. My process is grounded in understanding context, making thoughtful decisions, and iterating toward a useful outcome.</p>
        </section>

        <section id="contact" className="contact-section section-wrap section-space">
          <div className="contact-panel"><div><span className="section-kicker">04 / CONTACT</span><h2>Have a good problem<br/>to <em>solve?</em></h2><p>I’m open to conversations around digital products, AI implementation, full-stack development, and UI/UX design.</p><a className="button button-light" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={16}/></a></div><div className="contact-side"><span>DIRECT LINE</span><button className="email-copy" onClick={copyEmail}>{email}{copied ? <Check size={16}/> : <ArrowUpRight size={16}/>}</button>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/ganendrazefanyapatty/" target="_blank" rel="noreferrer">
              <Linkedin size={17}/> LinkedIn <ExternalLink size={13}/>
            </a>
            <a href="https://github.com/gegendo" target="_blank" rel="noreferrer">
              <Github size={17}/> GitHub <ExternalLink size={13}/>
            </a>
            <a href="https://www.instagram.com/gndrazp_/" target="_blank" rel="noreferrer">
              <Instagram size={17}/> Instagram <ExternalLink size={13}/>
            </a>
          </div>
        </div>
      </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">G.</span><span>GANENDRA PATTY</span></a><span>Designed with intent. Built with curiosity.</span><span>© {new Date().getFullYear()} GANENDRA ZEFANYA PATTY</span></footer>

      <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
        <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={`${selected.title} project details`} initial={{ opacity: 0, y: 24, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .985 }} transition={{ duration: .25 }}>
          <div className="modal-top"><span>{selected.number} / PROJECT NOTES</span><button aria-label="Close project details" onClick={() => setSelected(null)}><X size={20}/></button></div>
          <div className="modal-scroll"><div className="modal-image"><img src={selected.image} alt={selected.imageAlt}/></div><div className="modal-title-row"><div><span className="section-kicker">{selected.category} · {selected.year}</span><h2>{selected.title}</h2><p>{selected.subtitle}</p></div><span className="role-pill">{selected.role}</span></div><div className="modal-summary">{selected.summary}</div><div className="modal-detail-grid"><div><span className="detail-label">THE CONTEXT</span><p>{selected.challenge}</p></div><div><span className="detail-label">MY CONTRIBUTION</span><ul>{selected.contribution.map((line) => <li key={line}>{line}</li>)}</ul></div></div><div className="deliverables"><span className="detail-label">SCOPE & OUTPUTS</span><div>{selected.deliverables.map((item) => <span key={item}>{item}</span>)}</div></div>{selected.notes && <div className="project-note"><ShieldCheck size={17}/><p>{selected.notes}</p></div>}<div className="modal-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
          {projectLinks[selected.id] && <div className="modal-links"><span>LINKS</span>{projectLinks[selected.id].map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <ExternalLink size={13}/></a>)}</div>}<div className="modal-bottom"><button onClick={() => setSelected(null)}><ArrowLeft size={15}/> Back to projects</button><a href={`mailto:${email}?subject=${encodeURIComponent(`Question about ${selected.title}`)}`}>Discuss this project <Mail size={15}/></a></div>
        </motion.div>
      </motion.div>}</AnimatePresence>
    </div>
  );
}

export default App;
