import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ContactPage, HomePage, PageHeader, ProjectsPage, type Theme } from './portfolio/pages';
import { Footer, FriendlyCursor, Navigation, readPreference } from './portfolio/chrome';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => readPreference('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark');
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHome = path === '/';
  const isProjects = path === '/projects';
  const isContact = path === '/contact';
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);
  useEffect(() => {
    const title = isHome ? 'Indra Suthar : Full-Stack Dev & AI Projects' : `${isProjects ? 'Projects' : isContact ? 'Contact' : 'Page not found'} | Indra Suthar`;
    document.title = title;
    const url = `https://indrasuthar.tech${isHome ? '/' : path}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    if (!isHome && !isProjects && !isContact) {
      const robots = document.createElement('meta'); robots.name = 'robots'; robots.content = 'noindex'; document.head.append(robots);
      return () => robots.remove();
    }
  }, [path]);
  return <div className="site-shell">
    <Navigation theme={theme} toggleTheme={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} />
    <main id="main" tabIndex={-1} className="site-main">
      {isHome ? <HomePage theme={theme} /> : isProjects ? <ProjectsPage /> : isContact ? <ContactPage /> : <><PageHeader label="404" title="This page isn’t here." /><div className="empty-state"><a href="/" className="button"><ArrowLeft size={15} />Back home</a></div></>}
    </main>
    <Footer /><FriendlyCursor />
  </div>;
};

export default App;
