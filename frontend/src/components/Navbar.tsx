import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Inbox } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useFetch } from '../hooks/useFetch';
import { getMessages } from '../services/api';
import AdminUnlock from './AdminUnlock';
import PreviewToggleButton from './PreviewToggleButton';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { token } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();

  const { data: messages } = useFetch(['messages'], () => getMessages(token!), {
    enabled: !!token,
  });
  const hasUnread = (messages ?? []).some((message) => !message.read_at);

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const timer = setTimeout(() => {
      LINKS.forEach((l) => {
        const el = document.querySelector(l.href);
        if (el) observer.observe(el);
      });
    }, 500);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [location.pathname]);

  function handleHashClick(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    if (location.pathname === '/') return;
    event.preventDefault();
    navigate(`/${hash}`);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-border/80 bg-bg/75 shadow-[0_4px_20px_-12px_rgba(27,31,29,0.15)] backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <a
          href="#top"
          onClick={(event) => handleHashClick(event, '#top')}
          className="font-display text-xl font-semibold text-heading"
        >
          danil<span className="text-accent">.</span>top
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleHashClick(event, link.href)}
                className={`relative rounded-full px-3 py-1.5 text-sm transition ${
                  active === link.href ? 'text-heading' : 'text-text-muted hover:text-accent'
                }`}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-surface shadow-sm ring-1 ring-border"
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
          {token && (
            <li>
              <Link
                to="/inbox"
                title="Inbox"
                aria-label="Inbox"
                className="relative flex items-center text-text-muted transition hover:text-accent"
              >
                <Inbox className="h-4 w-4" />
                {hasUnread && (
                  <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent" />
                )}
              </Link>
            </li>
          )}
          <li className="flex items-center">
            <PreviewToggleButton />
          </li>
          <li className="flex items-center">
            <AdminUnlock />
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="text-sm text-heading md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-border px-6 py-3 md:hidden">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => {
                  handleHashClick(event, link.href);
                  setOpen(false);
                }}
                className="block py-2 text-sm text-text-muted transition hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
          {token && (
            <li>
              <Link
                to="/inbox"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 text-sm text-text-muted transition hover:text-accent"
              >
                <span className="relative flex items-center">
                  <Inbox className="h-4 w-4" />
                  {hasUnread && (
                    <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent" />
                  )}
                </span>
                Inbox
              </Link>
            </li>
          )}
          <li className="flex items-center gap-2 py-2">
            <PreviewToggleButton />
          </li>
          <li className="py-2">
            <AdminUnlock />
          </li>
        </ul>
      )}
    </header>
  );
}
