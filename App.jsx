import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Menu, X, Bot, MessageCircle, Workflow,
  Mic2, ShoppingBag, Code2, Check, ShieldCheck, Target, Layers3,
  Mail, Send, ChevronDown, Terminal, Cpu, Braces, Database
} from 'lucide-react';

// Replace these placeholders before publishing.
const WHATSAPP_NUMBER = '923000000000';
const CONTACT_EMAIL = 'hello@yourdomain.com';
const BRAND_NAME = 'Nexora';

const services = [
  { icon: Bot, n: '01', title: 'AI agents', desc: 'Purpose-built assistants that understand requests, qualify leads, and handle repeatable customer interactions.', tags: ['Conversational AI', 'Support systems'] },
  { icon: MessageCircle, n: '02', title: 'WhatsApp systems', desc: 'Turn WhatsApp into a reliable channel for enquiries, order flows, customer updates, and support.', tags: ['WhatsApp API', 'Customer journeys'] },
  { icon: Workflow, n: '03', title: 'Workflow engineering', desc: 'Connect your tools, move information between systems, and remove repetitive operational tasks.', tags: ['n8n', 'API integrations'] },
  { icon: Mic2, n: '04', title: 'Voice automation', desc: 'Voice assistants that can respond to routine calls, collect information, and support appointment flows.', tags: ['AI voice', 'Call workflows'] },
  { icon: ShoppingBag, n: '05', title: 'Commerce systems', desc: 'Streamline store operations with connected order, inventory, notification, and customer workflows.', tags: ['Shopify', 'E-commerce'] },
  { icon: Code2, n: '06', title: 'Web development', desc: 'Build fast, considered websites and web experiences that make your business easier to understand.', tags: ['Websites', 'Frontend'] },
];

const projects = [
  { n: '01', type: 'WHATSAPP / CUSTOMER OPERATIONS', title: 'A better way to handle enquiries', desc: 'An illustrative assistant flow for answering common questions, collecting customer details, and routing requests to the right place.', tech: ['WhatsApp', 'n8n', 'AI agent'], visual: 'chat' },
  { n: '02', type: 'RESTAURANT / ORDER OPERATIONS', title: 'Orders, organised from the start', desc: 'A demo ordering workflow that captures menu choices, quantities, delivery details, and a structured order summary.', tech: ['AI agent', 'Google Sheets', 'Automation'], visual: 'order' },
  { n: '03', type: 'SALES / LEAD OPERATIONS', title: 'A clearer path from lead to follow-up', desc: 'An outreach workflow concept that organises prospect information and prepares consistent follow-up tasks.', tech: ['Lead capture', 'CRM', 'Integrations'], visual: 'pipeline' },
];

const fadeUp = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .6, ease: [.2,.7,.2,1] } } };
const links = [['About', '#about'], ['Services', '#services'], ['Projects', '#work'], ['Process', '#process'], ['Contact', '#contact']];

function Logo() {
  return <a href="#home" className="brand" aria-label={`${BRAND_NAME} home`}>
    <span className="brand-symbol"><i /><i /><i /></span>
    <span>{BRAND_NAME}<b>.</b></span>
  </a>;
}

function SectionHeading({ eyebrow, title, text, center = false }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} className={`section-heading ${center ? 'center' : ''}`}>
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </motion.div>;
}

function Button({ children, href, secondary = false }) {
  return <a className={`button ${secondary ? 'button-outline' : 'button-solid'}`} href={href}>{children}<ArrowUpRight size={17} /></a>;
}

function ProjectVisual({ type }) {
  if (type === 'chat') return <div className="project-visual chat-visual">
    <div className="visual-header"><span className="status-indicator" /> CONVERSATION PREVIEW <span className="visual-meta">01 / LIVE FLOW</span></div>
    <div className="chat-line assistant-line"><span className="chat-avatar">N</span><span>Welcome. What can we help you with today?</span></div>
    <div className="chat-line visitor-line"><span>I'd like to check an order.</span></div>
    <div className="chat-line assistant-line"><span className="chat-avatar">N</span><span>Sure. Share your order reference and we'll take a look.</span></div>
    <div className="visual-foot"><span>AI ASSISTANT</span><span>RESPONSE FLOW <ArrowUpRight size={12}/></span></div>
  </div>;
  if (type === 'order') return <div className="project-visual order-visual">
    <div className="visual-header">ORDER RECORD <span className="visual-meta">DEMO DATA</span></div>
    <div className="order-number"><span>ORDER</span><strong>#NX-2048</strong><span className="order-state">CAPTURED</span></div>
    <div className="order-item"><span className="item-square">01</span><span>Chicken Fajita Pizza</span><b>× 1</b></div>
    <div className="order-item"><span className="item-square">02</span><span>Cold drink</span><b>× 2</b></div>
    <div className="order-total"><span>ORDER TOTAL</span><strong>PKR 1,500</strong></div>
    <div className="visual-foot"><span>DETAILS STRUCTURED</span><span><Check size={13}/> READY FOR REVIEW</span></div>
  </div>;
  return <div className="project-visual pipeline-visual">
    <div className="visual-header">AUTOMATION SEQUENCE <span className="visual-meta">03 STEPS</span></div>
    {['New prospect received', 'Contact details organised', 'Follow-up task prepared'].map((s, i) => <div className="pipeline-step" key={s}><span className="pipeline-index">0{i + 1}</span><span>{s}</span><Check size={14}/></div>)}
    <div className="pipeline-result"><span className="status-indicator"/> WORKFLOW COMPLETE <span>00:04.2</span></div>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi ${BRAND_NAME}! I'd like to discuss a project.`)}`;

  function submit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nProject details:\n${form.message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return <div className="site-shell">
    <div className="grain" aria-hidden="true" />
    <header className="navbar">
      <div className="nav-inner"><Logo />
        <nav className="desktop-nav">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <a href="#contact" className="nav-contact">Start a project <ArrowUpRight size={15}/></a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      {menuOpen && <nav className="mobile-menu">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16}/></a>)}</nav>}
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-kicker"><span className="status-indicator"/> INDEPENDENT SOFTWARE & AUTOMATION STUDIO <span className="kicker-index">EST. / 01</span></div>
        <div className="hero-grid">
          <motion.div className="hero-copy-block" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .1 } } }}>
            <motion.h1 variants={fadeUp}>Build better.<br/><span>Work smarter.</span></motion.h1>
            <motion.p variants={fadeUp}>We engineer practical digital systems, AI agents, and automations that help businesses operate with more clarity and less friction.</motion.p>
            <motion.div variants={fadeUp} className="hero-actions"><Button href="#contact">Discuss a project</Button><Button href="#work" secondary>View selected work</Button></motion.div>
            <motion.div variants={fadeUp} className="hero-note"><span className="note-rule"/><span>THOUGHTFUL ENGINEERING<br/><b>BUILT AROUND YOUR BUSINESS</b></span></motion.div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>
            <div className="visual-topline"><span>FIG. 001</span><span>SYSTEM ARCHITECTURE / CONCEPT</span></div>
            <div className="architecture">
              <div className="arch-center"><div className="arch-core"><Cpu size={35}/></div><span>CORE SYSTEM</span><small>INTELLIGENCE LAYER</small></div>
              <div className="arch-node arch-node-a"><Bot/><span>AI AGENTS</span><small>01 / INTERFACE</small></div>
              <div className="arch-node arch-node-b"><Workflow/><span>WORKFLOWS</span><small>02 / LOGIC</small></div>
              <div className="arch-node arch-node-c"><Database/><span>DATA LAYER</span><small>03 / STRUCTURE</small></div>
              <div className="arch-node arch-node-d"><Braces/><span>INTEGRATIONS</span><small>04 / CONNECT</small></div>
              <div className="arch-connector connector-a"/><div className="arch-connector connector-b"/><div className="arch-connector connector-c"/><div className="arch-connector connector-d"/>
            </div>
            <div className="visual-bottomline"><span>MODULAR BY DESIGN</span><span>01 — 04 <ArrowUpRight size={13}/></span></div>
          </motion.div>
        </div>
        <div className="hero-index-row"><span>WHAT WE BUILD</span><div className="ticker"><span>AI SYSTEMS <b>✳</b> WORKFLOW ENGINEERING <b>✳</b> WEB DEVELOPMENT <b>✳</b> INTEGRATIONS <b>✳</b> </span></div><span className="scroll-cue">SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section id="about" className="section-wrap about-section">
        <div className="about-layout">
          <SectionHeading eyebrow="01 / ABOUT THE STUDIO" title={<>Technology should<br/>move work <em>forward.</em></>} />
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-copy"><p className="about-lead">We are a small, hands-on team focused on making useful technology work in the real world.</p><p>At <b>{BRAND_NAME}</b>, we bring software development, AI, and automation together to solve operational problems. We start by understanding how your business works, then build systems around the people and tools already in place.</p><a href="#contact" className="text-link">A little more about your project <ArrowUpRight size={16}/></a></motion.div>
        </div>
        <div className="principles-grid">
          {[{ icon: Target, n: 'A', title: 'Purpose before tools', desc: 'Every build starts with a real problem and a clearly defined outcome.' }, { icon: Layers3, n: 'B', title: 'Systems that connect', desc: 'We make your existing platforms work together instead of adding more friction.' }, { icon: ShieldCheck, n: 'C', title: 'Built with intention', desc: 'Clear scope, considered decisions, and communication throughout the process.' }].map(({ icon: Icon, n, title, desc }) => <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="principle" key={n}><div className="principle-top"><span>{n} / PRINCIPLE</span><Icon size={19}/></div><h3>{title}</h3><p>{desc}</p></motion.article>)}
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-wrap"><div className="section-topline"><span>02 / CAPABILITIES</span><span>DESIGN · ENGINEERING · DELIVERY</span></div>
          <SectionHeading eyebrow="WHAT WE DO" title={<>Digital solutions.<br/><em>Engineered to work.</em></>} text="From a focused automation to a connected business platform, we build the right-sized solution for the job." />
          <div className="services-grid">{services.map(({ icon: Icon, n, title, desc, tags }) => <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} className="service-card" key={title}><div className="service-top"><span>{n} / SERVICE</span><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><div className="service-bottom"><div className="tag-row">{tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Ask about ${title}`}><ArrowUpRight size={18}/></a></div></motion.article>)}</div>
        </div>
      </section>

      <section id="work" className="section-wrap work-section">
        <div className="section-topline"><span>03 / SELECTED WORK</span><span>CONCEPTS & DEMONSTRATIONS</span></div>
        <div className="work-heading"><SectionHeading eyebrow="BUILT TO SOLVE" title={<>Ideas into<br/><em>working systems.</em></>} text="A sample of the workflows and experiences we can create. These are illustrative demo concepts, not client case studies."/><div className="work-stamp"><span>NX / LAB</span><strong>03</strong><small>DEMO CONCEPTS</small></div></div>
        <div className="projects-list">{projects.map(project => <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} className="project-row" key={project.n}><div className="project-info"><span className="project-type">{project.n} / {project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-row">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div></div><ProjectVisual type={project.visual}/></motion.article>)}</div>
      </section>

      <section id="process" className="process-section"><div className="section-wrap"><div className="section-topline"><span>04 / OUR APPROACH</span><span>FROM FIRST CALL TO LAUNCH</span></div><SectionHeading eyebrow="HOW WE WORK" title={<>A clear process.<br/><em>No unnecessary layers.</em></>} text="Good work comes from understanding the problem, agreeing on the plan, and building with care."/>
        <div className="process-grid">{[{ n: '01', title: 'Understand', desc: 'We learn about your business, your current tools, and the work that needs improving.' }, { n: '02', title: 'Map it out', desc: 'We define the solution, scope, integrations, milestones, and what success should look like.' }, { n: '03', title: 'Engineer', desc: 'We build, connect, and test the system with attention to usability and reliability.' }, { n: '04', title: 'Go live', desc: 'We launch, walk you through the system, and help plan the next iteration.' }].map(step => <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="process-step" key={step.n}><span className="process-number">{step.n}</span><div className="process-rule"><i/></div><h3>{step.title}</h3><p>{step.desc}</p></motion.article>)}</div>
      </div></section>

      <section className="section-wrap cta-section"><div className="cta-panel"><div className="cta-grid-mark"/><div className="eyebrow"><span/> 05 / THE NEXT STEP</div><h2>Have a problem<br/>worth <em>solving?</em></h2><div className="cta-bottom"><p>Tell us what is slowing your business down. We will help you explore a practical way forward.</p><Button href="#contact">Start a conversation</Button></div><span className="cta-index">NX — 2026</span></div></section>

      <section id="contact" className="section-wrap contact-section"><div className="section-topline"><span>06 / CONTACT</span><span>LET'S MAKE SOMETHING USEFUL</span></div><div className="contact-layout"><div className="contact-intro"><SectionHeading eyebrow="START A CONVERSATION" title={<>Let's talk<br/>about <em>what's next.</em></>} text="Give us a little context about your project. We will take it from there."/><div className="contact-details"><a href={`mailto:${CONTACT_EMAIL}`}><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL</small><b>{CONTACT_EMAIL}</b></span><ArrowUpRight size={16}/></a><a href={wa} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={18}/></span><span><small>WHATSAPP</small><b>Start a conversation</b></span><ArrowUpRight size={16}/></a></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><span>PROJECT ENQUIRY</span><span>FORM / 001</span></div>
          <div className="form-row"><label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com"/></label></div>
          <label>What do you need help with?<span className="select-wrap"><select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}><option value="">Choose a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Something else</option></select><ChevronDown size={16}/></span></label>
          <label>Project details<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="What are you trying to build or improve?"/></label>
          <button className="button button-solid submit-btn" type="submit">Send project enquiry <Send size={16}/></button>
          <p className="form-foot">{sent ? 'Your email app should open with your enquiry. If it does not, email us directly.' : 'Submitting opens your email app with these details. This website does not store form submissions.'}</p>
        </form></div>
      </section>
    </main>

    <footer className="footer section-wrap"><div className="footer-main"><div><Logo/><p>Software, AI, and automation<br/>for better ways of working.</p></div><div className="footer-nav">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</span><span>BUILT WITH INTENTION. <b>NX / STUDIO</b></span></div></footer>
    <a href={wa} className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={19}/><span>Message us</span></a>
  </div>;
}
