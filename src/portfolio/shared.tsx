import React, { useRef } from 'react';
import { ArrowUpRight, Braces, Code2, Database, Files, RadioTower, KeyRound } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { SiTypescript, SiJavascript, SiPython, SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub, SiOpenai, SiVercel, SiPostman, SiCplusplus, SiLangchain, SiShadcnui, SiGithubactions, SiHuggingface, SiWebrtc, SiGooglegemini, SiPytest, SiStreamlit } from 'react-icons/si';
import type { Project } from './data';
import { PixelGreeting } from './PixelGreeting';
import { SiDocker, SiGo, SiPostgresql } from 'react-icons/si';

const icons: Record<string, [React.ElementType, string]> = {
  Docker: [SiDocker, '#2496ed'], Go: [SiGo, '#00add8'], PostgreSQL: [SiPostgresql, '#4169e1'], VectorDB: [Database, 'currentColor'],
  'shadcn/ui': [SiShadcnui, 'currentColor'], 'GitHub Actions': [SiGithubactions, 'currentColor'], 'Hugging Face': [SiHuggingface, 'currentColor'], WebRTC: [SiWebrtc, 'currentColor'], WebSockets: [RadioTower, 'currentColor'], 'REST APIs': [Braces, 'currentColor'], RAG: [Files, 'currentColor'], Pinecone: [Database, 'currentColor'], Gemini: [SiGooglegemini, 'currentColor'], Pytest: [SiPytest, 'currentColor'], Streamlit: [SiStreamlit, 'currentColor'], OAuth: [KeyRound, 'currentColor'], 'Stream API': [RadioTower, 'currentColor'],
  TypeScript: [SiTypescript, '#3178c6'], JavaScript: [SiJavascript, '#c9ac16'], Python: [SiPython, '#4584b6'], React: [SiReact, '#149eca'], 'Tailwind CSS': [SiTailwindcss, '#06b6d4'], 'Node.js': [SiNodedotjs, '#5fa04e'], Express: [SiExpress, 'currentColor'], MongoDB: [SiMongodb, '#47a248'], Git: [SiGit, '#f05032'], GitHub: [SiGithub, 'currentColor'], OpenAI: [SiOpenai, 'currentColor'], Vercel: [SiVercel, 'currentColor'], Postman: [SiPostman, '#ff6c37'], 'C/C++': [SiCplusplus, '#659ad2'], LangChain: [SiLangchain, 'currentColor'],
};

export function Badge({ name }: { name: string }) {
  const [Icon, color] = icons[name] || [Code2, 'currentColor'];
  return <span className="skill-badge"><Icon size={13} style={{ color }} aria-hidden="true" />{name}</span>;
}

export function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return <section className="ruled-section" aria-labelledby={id}><h2 className="section-title" id={id}>{title}</h2>{children}</section>;
}

export function External({ children, href, className = '', ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <External href={project.live || project.code} className="project-preview" aria-label={`Open ${project.name}`}>
      <img src={project.image} alt={`${project.name} interface`} width={640} height={380} loading="lazy" />
    </External>
    <div className="project-heading"><h3><External href={project.live || project.code}>{project.name}</External></h3><div className="project-actions">
      {project.live && <External href={project.live} className="mini-link" aria-label={`${project.name} live demo`}>Live<ArrowUpRight size={11} aria-hidden="true" /></External>}
      <External href={project.code} className="mini-link" aria-label={`${project.name} source code`}><Github size={12} aria-hidden="true" />Code</External>
    </div></div>
    <p className="project-description">{project.description}</p>
    <ul className="badge-list" aria-label={`${project.name} technologies`}>{project.tech.map(name => <li key={name}><Badge name={name} /></li>)}</ul>
  </article>;
}

export function DotBanner({ small = false }: { small?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref} className={`dot-banner${small ? ' dot-banner-small' : ''}`} aria-hidden="true" onPointerMove={event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty('--dot-x', `${event.clientX - bounds.left}px`);
    ref.current?.style.setProperty('--dot-y', `${event.clientY - bounds.top}px`);
  }}>
    <div className="dot-highlight" />
    {!small && <div className="banner-art">
      <PixelGreeting />
    </div>}
  </div>;
}
