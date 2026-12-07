import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ArrowUp, Radio, ChevronDown, Clock } from 'lucide-react';
import { FIRM, SERVICES } from '../data';
import { useNews, WhatsAppIcon } from './ui';
import { getUpcomingDeadlines } from '../lib/updates';
import { pageFor, pageUrl } from '../seo-data';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services', sub: true },
  { to: '/updates', label: 'Updates' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export function Logo({ light }) {
  return (
    <Link to="/" className={`logo ${light ? 'light' : ''}`} aria-label={FIRM.name}>
      <span className="logo-mark">
        <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden>
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1E7A4C" />
              <stop offset="1" stopColor="#0C3B24" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="10" fill="url(#lg)" />
          <text x="20" y="26" textAnchor="middle" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="16" fill="#F4D58D">
            CA
          </text>
        </svg>
      </span>
      <span className="logo-text">
        <strong>Nikitha M Gowda</strong>
        <small>Chartered Accountant</small>
      </span>
    </Link>
  );
}

function NewsTicker() {
  const { items } = useNews();
  const deadlines = getUpcomingDeadlines(30).slice(0, 4);
  const entries = [
    ...deadlines.map((d) => ({
      key: 'd' + d.title + d.date,
      text: `${d.date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} · ${d.title}`,
      tag: 'Due',
      to: '/updates#calendar',
    })),
    ...items.slice(0, 12).map((n) => ({ key: n.link, text: n.title, tag: n.topic, href: n.link })),
  ];
  if (!entries.length) return null;
  const list = [...entries, ...entries];
  return (
    <div className="ticker">
      <span className="ticker-label">
        <Radio size={14} className="pulse-icon" /> Live updates
      </span>
      <div className="ticker-track-wrap">
        <div className="ticker-track" style={{ animationDuration: `${entries.length * 7}s` }}>
          {list.map((e, i) =>
            e.href ? (
              <a key={e.key + i} href={e.href} target="_blank" rel="noopener noreferrer">
                <em>{e.tag}</em> {e.text}
              </a>
            ) : (
              <Link key={e.key + i} to={e.to}>
                <em className="due">{e.tag}</em> {e.text}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="tb-group">
          <span>
            <MapPin size={14} /> {FIRM.location}
          </span>
          <span>
            <Clock size={14} /> {FIRM.hours}
          </span>
        </div>
        <div className="tb-group">
          <a href={`mailto:${FIRM.email}`}>
            <Mail size={14} /> {FIRM.email}
          </a>
          <a href={`tel:${FIRM.phoneRaw}`}>
            <Phone size={14} /> {FIRM.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Logo />
        <nav className="nav-links">
          {NAV.map((n) =>
            n.sub ? (
              <div className="dropdown" key={n.to}>
                <NavLink to={n.to}>
                  {n.label} <ChevronDown size={14} />
                </NavLink>
                <div className="dropdown-menu">
                  {SERVICES.map((s) => (
                    <Link key={s.id} to={`/services/${s.id}`}>
                      <strong>{s.title}</strong>
                      <span>{s.tagline}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={n.to} to={n.to} end={n.to === '/'}>
                {n.label}
              </NavLink>
            )
          )}
        </nav>
        <div className="nav-actions">
          <a href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer" className="nav-icon wa" aria-label="WhatsApp">
            <WhatsAppIcon size={22} />
          </a>
          <a href={`tel:${FIRM.phoneRaw}`} className="btn btn-primary nav-cta">
            <Phone size={16} /> <span>Call now</span>
          </a>
        </div>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {NAV.map((n, i) => (
              <motion.div key={n.to} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                <NavLink to={n.to} end={n.to === '/'}>
                  {n.label}
                </NavLink>
              </motion.div>
            ))}
            <a href={`tel:${FIRM.phoneRaw}`} className="btn btn-primary">
              <Phone size={16} /> {FIRM.phoneDisplay}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="muted">
            A Chartered Accountant practice in Bengaluru, Karnataka focused on accounting integrity, tax compliance, and
            assurance.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="contact-list">
            <li>
              <MapPin size={16} />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FIRM.mapQuery)}`} target="_blank" rel="noopener noreferrer">
                {FIRM.address.join(', ')}
              </a>
            </li>
            <li>
              <Phone size={16} /> <a href={`tel:${FIRM.phoneRaw}`}>{FIRM.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} /> <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
            </li>
            <li>
              <WhatsAppIcon size={16} />{' '}
              <a href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp chat
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} {FIRM.name}. This website is maintained for informational purposes only and does
          not constitute solicitation, advertisement, or formal tax, audit, or legal advice.
        </div>
      </div>
    </footer>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function Floaters() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="floaters">
      <AnimatePresence>
        {show && (
          <motion.button
            className="fab fab-top"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <a className="fab fab-wa" href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon size={30} />
      </a>
    </div>
  );
}

export default function Layout() {
  const location = useLocation();
  // Email links: phones open their mail app (mailto works there). Computers
  // often have no mail app set up, so open Gmail's compose window instead.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="mailto:"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      if (mobile) return;
      e.preventDefault();
      const url = new URL(a.getAttribute('href'));
      const compose = new URL('https://mail.google.com/mail/');
      compose.searchParams.set('view', 'cm');
      compose.searchParams.set('fs', '1');
      compose.searchParams.set('to', decodeURIComponent(url.pathname));
      const subject = url.searchParams.get('subject');
      const body = url.searchParams.get('body');
      if (subject) compose.searchParams.set('su', subject);
      if (body) compose.searchParams.set('body', body);
      window.open(compose.toString(), '_blank', 'noopener');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  // Keep title, description and canonical link in step with the current page.
  useEffect(() => {
    const page = pageFor(location.pathname);
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl(page));
  }, [location.pathname]);
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }), 300);
    } else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return (
    <>
      <ScrollProgress />
      <TopBar />
      <NewsTicker />
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <Floaters />
    </>
  );
}
