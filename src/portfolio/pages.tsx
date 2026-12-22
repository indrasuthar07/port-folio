import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, FileText, GraduationCap, Mail, MessageSquare, Search, Send } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { GitHubCalendar } from 'react-github-calendar';
import { achievements, profile, projects, skillGroups } from './data';
import { Badge, DotBanner, External, ProjectCard, Section } from './shared';

export type Theme = 'dark' | 'light';

function ProfileHeader() {
  const [initials, setInitials] = useState(false);
  const [role, setRole] = useState(0);
  const roles = ['Software Engineer', 'Full-Stack Developer', 'Generative AI'];
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setRole(value => (value + 1) % roles.length), 3500);
    return () => window.clearInterval(timer);
  }, []);
  return <><header className="profile-header">
    <div className="avatar-column">
      <div className="avatar-frame">{initials ? <span className="avatar-initials">IS</span> : <img src={profile.avatar} alt="Indra Suthar’s GitHub avatar" width={84} height={84} />}</div>
      <button className="avatar-switch" type="button" role="switch" aria-label="Show initials instead of avatar" aria-checked={initials} onClick={() => setInitials(value => !value)}><span /></button>
    </div>
    <div className="profile-copy"><h1>{profile.name}</h1><p className="profile-role"><span className="sr-only">Software Engineer, Full-Stack Developer, Generative AI</span><span key={role} className="role-text" aria-hidden="true">{roles[role]}</span></p>
      <p className="profile-note">From Jodhpur. Building, learning, figuring it out.</p>
      <div className="profile-actions"><a href="/contact" className="button button-small"><MessageSquare size={14} aria-hidden="true" />Let’s talk</a><External href={profile.resume} className="button button-small profile-resume"><FileText size={14} aria-hidden="true" />Resume<ArrowUpRight size={12} aria-hidden="true" /></External></div>
    </div>
  </header></>;
}

function Connections() {
  return <Section title="Connect" id="connect"><div className="connect-links">
    <External href={profile.resume} className="button button-small"><FileText size={14} aria-hidden="true" />Resume</External>
    <a href="/contact" className="button button-small"><Send size={14} aria-hidden="true" />Contact</a>
    <External href={profile.github} className="button button-small"><Github size={14} aria-hidden="true" />GitHub</External>
    <External href={profile.linkedin} className="button button-small"><Linkedin size={14} aria-hidden="true" />LinkedIn</External>
    <External href={profile.twitter} className="button button-small"><span aria-hidden="true">𝕏</span>X (Twitter)</External>
    <a href={`mailto:${profile.email}`} className="button button-small"><Mail size={14} aria-hidden="true" />Email</a>
  </div></Section>;
}

function Activity({ theme }: { theme: Theme }) {
  return <Section title="Activity" id="activity"><div className="activity-content">
    <div className="calendar-scroll" tabIndex={0} role="region" aria-label="GitHub contributions, scroll horizontally for the full year">
      <GitHubCalendar username="indrasuthar07" colorScheme={theme} blockSize={9} blockMargin={3} blockRadius={2} fontSize={11} year="last" errorMessage="GitHub activity is unavailable right now." theme={{dark: ['#1c1c1c', '#164c2b', '#226e39', '#2f9c4a', '#4bd56b'], light: ['#ebedf0', '#c6e48b', '#7bc96f', '#239a3b', '#196127']}} />
    </div><External href={profile.github} className="activity-link">View activity on GitHub <ArrowUpRight size={12} aria-hidden="true" /></External>
  </div></Section>;
}

function FocusAndContact() {
  return <section className="focus-section" aria-label="Areas of focus and contact">
    <div className="focus-diagram" aria-label="Backend development, full-stack applications, generative AI, and developer tools">
      <div className="focus-circle circle-top"><span>Backend<br />development</span></div>
      <div className="focus-circle circle-left"><span>Full-stack<br />applications</span></div>
      <div className="focus-circle circle-right"><span>Generative AI</span></div>
      <div className="focus-circle circle-bottom"><span>Developer<br />tools</span></div>
      <img className="focus-avatar" src={profile.avatar} alt="" width={64} height={64} loading="lazy" />
    </div>
    <div className="contact-cta"><p>Have something in mind? Let’s talk.</p><a href="/contact" className="button"><MessageSquare size={16} aria-hidden="true" />Get in touch</a></div>
  </section>;
}

export function HomePage({ theme }: { theme: Theme }) {
  return <>
    <DotBanner /><ProfileHeader />
    <Section title="About" id="about"><ul className="about-list">
      <li>I’m Indra, a Computer Science student at <span className="underlined">IIIT Bhagalpur</span>. I build web apps and developer tools, and write about data structures and algorithms.</li>
      <li>I work across the stack with <span className="underlined">React, TypeScript, Node.js and PostgreSQL</span>, from the API and database to the interface.</li>
      <li>I also build with <span className="underlined">Python, OpenAI and LangChain</span>. Recent projects include a terminal-sharing tool and an AI-powered CLI.</li>
    </ul></Section>
    <Connections />
    <Section title="Experience" id="experience"><div className="experience-entry"><div className="company-icon">tuf<span>+</span></div><div className="experience-copy"><div className="experience-heading"><h3><External href="https://takeuforward.org/">TakeUforward</External></h3><time>Jun 2026 — Present</time></div><p>Technical Intern · Remote</p><p className="experience-detail">DSA editorials, technical articles, and algorithm explainers.</p></div></div></Section>
    <Section title="Education" id="education"><div className="experience-entry"><div className="company-icon education-icon"><GraduationCap size={24} aria-hidden="true" /></div><div className="experience-copy"><div className="experience-heading"><h3>IIIT Bhagalpur</h3><span className="date">2024 — 2028</span></div><p>B.Tech · Computer Science & Engineering</p><p className="experience-detail">CGPA: 8.5 / 10</p></div></div></Section>
    <Activity theme={theme} />
    <Section title="Projects" id="projects"><div className="project-grid">{projects.slice(0, 2).map(project => <ProjectCard key={project.name} project={project} />)}</div><div className="section-action"><a href="/projects" className="button">See all projects<ArrowRight size={17} aria-hidden="true" /></a></div></Section>
    <Section title="Skills" id="skills"><div className="skill-groups">{skillGroups.map(group => <div className="skill-group" key={group.name}>
      <h3>{group.name}</h3>
      <ul aria-label={`${group.name} skills`}>{group.skills.map(name => <li key={name}><Badge name={name} /></li>)}</ul>
    </div>)}</div></Section>
    <Section title="Achievements" id="achievements"><ul className="achievements-list">{achievements.map(item => <li key={item.title}><span className="achievement-dot" aria-hidden="true">•</span><div><h3>{item.link ? <External href={item.link}>{item.title}<ArrowUpRight size={13} aria-hidden="true" /></External> : item.title}</h3><p>{item.detail}</p></div></li>)}</ul></Section>
    <FocusAndContact />
  </>;
}

export function PageHeader({ label, title }: { label: string; title: string }) {
  return <header className="page-header"><p>{label}</p><h1>{title}</h1></header>;
}

export function ProjectsPage() {
  const [query, setQuery] = useState('');
  const filtered = projects.filter(project => `${project.name} ${project.description} ${project.tech.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <><PageHeader label="Projects" title="Things I’ve built" /><div className="page-toolbar"><a href="/" className="back-link"><ArrowLeft size={15} aria-hidden="true" />Home</a><label className="search-field"><Search size={16} aria-hidden="true" /><span className="sr-only">Search projects</span><input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Search projects…" /></label></div>
    <p className="sr-only" role="status">{filtered.length} projects found</p>
    {filtered.length ? <div className="project-grid">{filtered.map(project => <ProjectCard key={project.name} project={project} />)}</div> : <div className="empty-state"><p>No projects match “{query}”.</p><button className="button" onClick={() => setQuery('')}>Clear search</button></div>}
  </>;
}

export function ContactPage() {
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setNotice('Email address copied.');
    } catch {
      setNotice('Couldn’t copy automatically. You can select the email address above.');
    }
  }
  return <div className="contact-minimal">
    <div className="contact-back"><a href="/" className="back-link"><ArrowLeft size={14} aria-hidden="true" />Back home</a><span>Contact</span></div>
    <header className="contact-intro">
      <p className="contact-eyebrow">A conversation starts somewhere.</p>
      <h1>Say hello<span>.</span></h1>
      <p>A project, a question, or just a hello.<br />Email is the easiest way to reach me.</p>
    </header>
    <section className="contact-email-section" aria-labelledby="email-heading">
      <h2 id="email-heading">Email</h2>
      <div className="contact-address-row"><a className="contact-address" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} aria-hidden="true" /></a><button type="button" className="copy-address" aria-label={copied ? 'Email copied' : 'Copy email address'} onClick={copyEmail}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}</button></div>
      <p className="contact-copy-status" role="status">{notice}</p>
    </section>
    <section className="contact-elsewhere" aria-labelledby="elsewhere-heading">
      <h2 id="elsewhere-heading">Elsewhere</h2>
      <External href={profile.github} className="contact-social-row"><Github size={17} aria-hidden="true" /><span>GitHub</span><small>@indrasuthar07</small><ArrowUpRight size={15} aria-hidden="true" /></External>
      <External href={profile.linkedin} className="contact-social-row"><Linkedin size={17} aria-hidden="true" /><span>LinkedIn</span><small>Indra Suthar</small><ArrowUpRight size={15} aria-hidden="true" /></External>
      <External href={profile.twitter} className="contact-social-row"><span className="contact-x" aria-hidden="true">𝕏</span><span>X / Twitter</span><small>@INDAR_X07</small><ArrowUpRight size={15} aria-hidden="true" /></External>
    </section>
    <div className="contact-resume-note"><span>Looking for my experience?</span><External href={profile.resume}>Resume <ArrowUpRight size={13} aria-hidden="true" /></External></div>
  </div>;
}
