import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, FileText, Home, Mail, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { profile, projects } from './data';
import { DotBanner, External } from './shared';
import type { Theme } from './pages';

export function readPreference(key: string, fallback: string) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}

export function Navigation({ theme, toggleTheme }: { theme: Theme; toggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(() => readPreference('portfolio-sound', 'off') === 'on');
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(value => !value); }
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  useEffect(() => {
    try { localStorage.setItem('portfolio-sound', sound ? 'on' : 'off'); } catch { /* Optional preference. */ }
    const tap = (event: MouseEvent) => {
      if (!sound || !(event.target instanceof Element) || !event.target.closest('a, button')) return;
      try {
        const context = audio.current || (audio.current = new AudioContext());
        void context.resume().catch(() => {});
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.connect(gain); gain.connect(context.destination);
        oscillator.frequency.setValueAtTime(650, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(320, context.currentTime + 0.035);
        gain.gain.setValueAtTime(0.025, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.04);
        oscillator.start(); oscillator.stop(context.currentTime + 0.045);
        oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
      } catch { /* Sound is an optional enhancement. */ }
    };
    document.addEventListener('click', tap);
    return () => document.removeEventListener('click', tap);
  }, [sound]);
  useEffect(() => () => { void audio.current?.close(); }, []);
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-nav"><a href="/" className="wordmark" aria-label="Indra — home">INDRA</a><nav aria-label="Main navigation"><a href="/projects" aria-current={location.pathname.startsWith('/projects') ? 'page' : undefined}>Projects</a><a href="/contact" aria-current={location.pathname.startsWith('/contact') ? 'page' : undefined}>Contact</a><button type="button" className="command-trigger" aria-label="Open command menu" onClick={() => setOpen(true)}><Search size={14} aria-hidden="true" /><span>Search</span><kbd>⌘K</kbd></button></nav><div className="nav-settings"><button type="button" aria-label={sound ? 'Mute interface sounds' : 'Enable interface sounds'} aria-pressed={sound} onClick={() => setSound(value => !value)}>{sound ? <Volume2 size={16} /> : <VolumeX size={16} />}</button><button type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button></div></header>
    {open && <CommandMenu close={() => setOpen(false)} toggleTheme={toggleTheme} theme={theme} />}
  </>;
}

function CommandMenu({ close, toggleTheme, theme }: { close: () => void; toggleTheme: () => void; theme: Theme }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const items = [
    { name: 'Home', hint: 'Page', icon: Home, href: '/' },
    { name: 'All projects', hint: 'Page', icon: FileText, href: '/projects' },
    { name: 'Contact', hint: 'Page', icon: Mail, href: '/contact' },
    { name: 'Resume', hint: 'PDF', icon: FileText, href: profile.resume },
    { name: 'GitHub', hint: 'Profile', icon: Github, href: profile.github },
    { name: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, hint: 'Setting', icon: theme === 'dark' ? Sun : Moon, href: '' },
    ...projects.map(project => ({ name: project.name, hint: 'Project', icon: ArrowUpRight, href: project.live || project.code })),
  ].filter(item => item.name.toLowerCase().includes(query.toLowerCase().trim()));
  useEffect(() => { dialog.current?.showModal(); }, []);
  function choose(index: number) {
    const item = items[index];
    if (!item) return;
    if (item.href) window.location.assign(item.href); else toggleTheme();
    close();
  }
  return <dialog ref={dialog} className="command-dialog" aria-labelledby="command-title" onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="command-content"><h2 id="command-title" className="sr-only">Command menu</h2><div className="command-search"><Search size={18} aria-hidden="true" /><input autoFocus role="combobox" aria-label="Search pages, projects and settings" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list" aria-activedescendant={items.length ? `command-${selected}` : undefined} placeholder="Where would you like to go?" value={query} onChange={event => { setQuery(event.target.value); setSelected(0); }} onKeyDown={event => {
      if (event.key === 'ArrowDown') { event.preventDefault(); setSelected(value => items.length ? (value + 1) % items.length : 0); }
      if (event.key === 'ArrowUp') { event.preventDefault(); setSelected(value => items.length ? (value - 1 + items.length) % items.length : 0); }
      if (event.key === 'Enter') { event.preventDefault(); choose(selected); }
    }} /><button type="button" aria-label="Close command menu" onClick={close}><X size={17} /></button></div>
    <div className="command-results" id="command-results" role="listbox" aria-label="Search results">{items.map((item, index) => <button type="button" key={item.name} id={`command-${index}`} role="option" aria-selected={index === selected} tabIndex={-1} onMouseEnter={() => setSelected(index)} onClick={() => choose(index)}><item.icon size={16} aria-hidden="true" /><span>{item.name}</span><small>{item.hint}</small>{index === selected && <Check size={13} aria-hidden="true" />}</button>)}</div>{!items.length && <p className="command-empty">No matches. Try a project name.</p>}<div className="command-footer">↑ ↓ to navigate <span>↵ to open</span><kbd>Esc</kbd> to close</div></div>
  </dialog>;
}

export function Footer() {
  return <footer className="site-footer"><div><p className="footer-inline">Built by <External href={profile.github}>{profile.name}</External> · © {new Date().getFullYear()} · <External href="https://github.com/indrasuthar07/port-folio">View source</External></p></div><DotBanner small /></footer>;
}

export function FriendlyCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!media.matches) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !ref.current) return;
      const target = event.target as Element;
      if (target.closest('input, textarea, dialog')) { ref.current.style.opacity = '0'; document.documentElement.classList.remove('friendly-cursor'); return; }
      ref.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      ref.current.style.opacity = '1'; document.documentElement.classList.add('friendly-cursor');
    };
    const hide = () => { if (ref.current) ref.current.style.opacity = '0'; document.documentElement.classList.remove('friendly-cursor'); };
    document.addEventListener('pointermove', move); document.addEventListener('pointerleave', hide); window.addEventListener('blur', hide);
    media.addEventListener('change', hide);
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', hide); window.removeEventListener('blur', hide); media.removeEventListener('change', hide); hide(); };
  }, []);
  return <div ref={ref} className="friendly-pointer" aria-hidden="true"><svg width="21" height="25" viewBox="0 0 21 25"><path d="M2 2L18 11L10 13L6 21Z" fill="var(--text)" stroke="var(--page)" strokeWidth="1.5" /></svg><span>hi</span></div>;
}
