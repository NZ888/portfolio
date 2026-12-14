'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { locales, site, type Locale } from '@/config/site';
import type { Dictionary } from '@/dictionaries/en';
const ids = ['about', 'projects', 'stack', 'contact'];
export function Header({ locale, d }: { locale: Locale; d: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-15% 0px -55% 0px' });
    ids.forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="header"><div className="container header-inner">
    <Link href={`/${locale}`} className="wordmark" aria-label={`${site.wordmark} — ${d.home}`}>{site.wordmark.toLowerCase()}<span className="wordmark-dot">.</span></Link>
    <nav id="main-navigation" aria-label={d.menu} className={`main-nav ${open ? 'is-open' : ''}`}>{ids.map((id, i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>{d.nav[i]}</a>)}</nav>
    <div className="header-actions"><div className="languages" role="group" aria-label={d.language}>{locales.map(l => <Link key={l} href={`/${l}`} hrefLang={l} lang={l} aria-label={{ en: 'English', pl: 'Polski', uk: 'Українська' }[l]} aria-current={l === locale ? 'page' : undefined} onClick={() => setOpen(false)}>{l.toUpperCase()}</Link>)}</div><a className="header-github" href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><button ref={button} className="menu-button" aria-label={open ? d.close : d.menu} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
  </div></header>;
}
