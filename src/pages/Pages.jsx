import { useState } from 'react';
import { Link, useParams, Navigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Check, ChevronDown, Phone, Mail, MapPin, Clock, Send, Briefcase, ExternalLink, User,
} from 'lucide-react';
import { FIRM, SERVICES, PRINCIPLES, ARTICLES, OPENINGS, OFFICIAL_PORTALS } from '../data';
import { Icon, Reveal, SectionHead, PageHero, WhatsAppIcon, LinkedInIcon } from '../components/ui';
import { NewsFeed, DeadlineList } from '../components/Updates';
import { ServiceCards, Workflow } from './Home';

/* ---------------- About ---------------- */
export function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${FIRM.short}`}
        text="A single-partner Chartered Accountant practice in Bengaluru, Karnataka, focused on accounting integrity, tax compliance, and assurance."
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Firm overview & Bengaluru presence"
              title="Disciplined financial and compliance support"
              text="We work closely with startups, growing enterprises, and individuals who value clean working papers, transparent scope alignment, and timely follow-through."
            />
            <Reveal className="profile-card">
              <div className="pc-avatar">
                <User size={34} />
              </div>
              <div>
                <h3>{FIRM.name}</h3>
                <p className="muted">Partner profile · Single-partner practice structure</p>
                <p>
                  Operated under a single-partner model in Bengaluru, ensuring direct partner involvement from initial
                  scoping and document review through final deliverables.
                </p>
                <dl>
                  <div>
                    <dt>Practice</dt>
                    <dd>Single partner</dd>
                  </div>
                  <div>
                    <dt>Profession</dt>
                    <dd>{FIRM.profession}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{FIRM.location}</dd>
                  </div>
                </dl>
                <a href={FIRM.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-linkedin">
                  <LinkedInIcon size={16} /> View LinkedIn profile
                </a>
              </div>
            </Reveal>
          </div>
          <div>
            <SectionHead eyebrow="Our approach & principles" title="How we conduct every engagement" />
            <div className="principles">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08} className="principle">
                  <Icon name={p.icon} size={22} />
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Six-step engagement workflow" center light />
          <Workflow dark />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Expertise" title="All practice areas" center />
          <ServiceCards />
        </div>
      </section>
    </>
  );
}

/* ---------------- Services ---------------- */
export function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Practice areas"
        text="Dedicated scope, compliance workflows, and guidance across GST & taxation, accounting, audit & assurance, business registration, and payroll & compliance."
      />
      <section className="section">
        <div className="container">
          <ServiceCards />
        </div>
      </section>
    </>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq ${open ? 'open' : ''}`}>
      <button onClick={() => setOpen(!open)}>
        {q} <ChevronDown size={18} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ServiceDetail() {
  const { id } = useParams();
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return <Navigate to="/services" replace />;
  return (
    <>
      <PageHero eyebrow="Practice area" title={s.title} text={s.tagline}>
        <div className="hero-ctas">
          <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="btn btn-gold">
            Enquire about {s.title} <ArrowRight size={18} />
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <Reveal>
              <p className="lead dark">{s.overview}</p>
            </Reveal>
            <SectionHead eyebrow="Scope" title="What's included" />
            <div className="scope-grid">
              {s.scope.map((x, i) => (
                <Reveal key={x.title} delay={i * 0.06} className="scope-item" >
                  <span className="check" style={{ background: s.color }}>
                    <Check size={16} />
                  </span>
                  <div>
                    <h4>{x.title}</h4>
                    <p>{x.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <SectionHead eyebrow="Process" title="How the engagement runs" />
            <div className="timeline">
              {s.process.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08} className="tl-item">
                  <span className="tl-num" style={{ background: s.color }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <SectionHead eyebrow="FAQs" title="Common questions" />
            {s.faqs.map((f) => (
              <Faq key={f.q} {...f} />
            ))}
          </div>
          <aside className="detail-side">
            <Reveal className="side-card">
              <h4>Who it's for</h4>
              <ul>
                {s.whoItIsFor.map((w) => (
                  <li key={w}>
                    <Check size={16} /> {w}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="side-card dark">
              <h4>Direct enquiry</h4>
              <p>Share your current status or questions with our Bengaluru desk.</p>
              <a href={`tel:${FIRM.phoneRaw}`} className="btn btn-gold">
                <Phone size={16} /> Call now
              </a>
              <a href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </Reveal>
            <Reveal className="side-card">
              <h4>Other services</h4>
              <ul className="other">
                {SERVICES.filter((x) => x.id !== s.id).map((x) => (
                  <li key={x.id}>
                    <Link to={`/services/${x.id}`}>
                      {x.title} <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}

/* ---------------- Updates / Knowledge centre ---------------- */
export function Updates() {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...new Set(ARTICLES.map((a) => a.category))];
  const [openId, setOpenId] = useState(null);
  return (
    <>
      <PageHero
        eyebrow="Knowledge centre"
        title="Updates & compliance guidance"
        text="Live tax and regulatory headlines, an automatically calculated compliance calendar, and practice notes — always current."
      />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Live feed" title="Latest regulatory news" text="GST · Income Tax · MCA · ICAI — refreshed automatically every few minutes." />
          <NewsFeed limit={18} />
        </div>
      </section>
      <section className="section alt" id="calendar">
        <div className="container updates-layout">
          <div>
            <SectionHead
              eyebrow="Tax calendar"
              title="Upcoming compliance due dates"
              text="Calculated from today's date — the list rolls forward on its own every day."
            />
            <DeadlineList days={90} limit={20} />
          </div>
          <aside className="calendar-panel">
            <h3>Official portals</h3>
            <div className="portal-list">
              {OFFICIAL_PORTALS.map((p) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.note}</small>
                  </div>
                  <ExternalLink size={16} />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Practice brief" title="Articles, reminders & FAQs" />
          <div className="chips" style={{ marginBottom: 28 }}>
            {cats.map((c) => (
              <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <motion.div layout className="articles-grid">
            {ARTICLES.filter((a) => cat === 'All' || a.category === cat).map((a) => (
              <motion.article layout key={a.id} id={a.id} className={`article-card ${openId === a.id ? 'expanded' : ''}`}>
                <span className="tag">{a.category}</span>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <AnimatePresence>
                  {openId === a.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="article-body">
                      {a.content.map((c) => (
                        <p key={c}>{c}</p>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="article-meta">
                  {a.source} · {a.date} · {a.readTime}
                </div>
                <button className="link-btn" onClick={() => setOpenId(openId === a.id ? null : a.id)}>
                  {openId === a.id ? 'Show less' : 'Read note'} <ArrowRight size={14} />
                </button>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Form sending (Web3Forms) ---------------- */
async function sendForm(subject, fields) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: import.meta.env.VITE_WEB3FORMS_KEY || FIRM.web3formsKey,
      subject,
      from_name: 'canikithagowda.com',
      replyto: fields.Email,
      botcheck: '',
      ...fields,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) throw new Error(json.message || 'Send failed');
}

function SendError({ text }) {
  return (
    <p className="error">
      Sorry, it couldn't be sent right now. Please{' '}
      <a href={`${FIRM.whatsappUrl}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
        send it on WhatsApp
      </a>{' '}
      or <a href={`mailto:${FIRM.email}?body=${encodeURIComponent(text)}`}>send it by email</a>.
    </p>
  );
}

/* ---------------- Careers ---------------- */
export function Careers() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', track: OPENINGS[0].track, notes: '' });
  const [status, setStatus] = useState(null);
  const text = `Career application\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nArea: ${form.track}\n\n${form.notes}`;
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendForm(`Career application: ${form.name} (${form.track})`, {
        Name: form.name,
        Email: form.email,
        Phone: form.phone || '—',
        'Practice area': form.track,
        'Background & notes': form.notes || '—',
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };
  const done = status === 'sent';
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Careers & opportunities"
        text="Build practical foundations in accounting, taxation, audit documentation, and compliance in Bengaluru."
      />
      <section className="section">
        <div className="container split top">
          <div>
            <SectionHead
              eyebrow="Working with Nikitha"
              title="Learn by doing, the right way"
              text="We value attention to detail, ethical conduct, structured working papers, and steady learning across direct tax, GST, accounting, and assurance engagements."
            />
            <h3 className="sub">Current openings</h3>
            {OPENINGS.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08} className="opening">
                <Briefcase size={22} />
                <div>
                  <h4>
                    {o.title} <span className="tag">{o.type}</span>
                  </h4>
                  <p>{o.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="form-card">
            {done ? (
              <div className="success">
                <h3>Application received</h3>
                <p>
                  Thank you, {form.name}. Your details have been sent. Please also{' '}
                  <a href={`mailto:${FIRM.email}?subject=${encodeURIComponent('CV: ' + form.name)}`}>email your CV</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3>Application enquiry form</h3>
                <div className="row2">
                  <label>
                    Full name *<input required value={form.name} onChange={set('name')} />
                  </label>
                  <label>
                    Email address *<input type="email" required value={form.email} onChange={set('email')} />
                  </label>
                </div>
                <div className="row2">
                  <label>
                    Phone number
                    <input type="tel" value={form.phone} onChange={set('phone')} />
                  </label>
                  <label>
                    Practice area of interest
                    <select value={form.track} onChange={set('track')}>
                      {OPENINGS.map((o) => (
                        <option key={o.track}>{o.track}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Background & notes
                  <textarea rows={4} value={form.notes} onChange={set('notes')} />
                </label>
                {status === 'error' && <SendError text={text} />}
                <button className="btn btn-primary full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Submit application enquiry'} <Send size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: params.get('service') || SERVICES[0].title, subject: '', message: '',
  });
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const text = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nSubject: ${form.subject}\n\n${form.message}`;

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendForm(`Website enquiry: ${form.subject} — ${form.name}`, {
        Name: form.name,
        Email: form.email,
        Phone: form.phone || '—',
        Service: form.service,
        Subject: form.subject,
        Message: form.message,
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const cards = [
    // Cards say what they do instead of printing the number, email or address.
    { icon: Phone, label: 'Phone', value: 'Tap to call', href: `tel:${FIRM.phoneRaw}` },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat instantly', href: FIRM.whatsappUrl },
    { icon: Mail, label: 'Email', value: 'Send an email', href: `mailto:${FIRM.email}` },
    { icon: LinkedInIcon, label: 'LinkedIn', value: 'View profile', href: FIRM.linkedin },
    { icon: MapPin, label: 'Office', value: `${FIRM.location} · Get directions`, href: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(FIRM.mapQuery)}` },
    { icon: Clock, label: 'Hours', value: FIRM.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact us"
        text="Connect with Nikitha in Bengaluru for enquiries across taxation, accounting, audit, registration, and payroll compliance."
      />
      <section className="section">
        <div className="container split top">
          <div className="contact-cards">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                {c.href ? (
                  <a className="contact-card" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    <span className="cc-icon">
                      <c.icon size={20} />
                    </span>
                    <div>
                      <small>{c.label}</small>
                      <strong>{c.value}</strong>
                    </div>
                  </a>
                ) : (
                  <div className="contact-card">
                    <span className="cc-icon">
                      <c.icon size={20} />
                    </span>
                    <div>
                      <small>{c.label}</small>
                      <strong>{c.value}</strong>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}
            <Reveal className="map-wrap">
              <iframe
                title={`Map: ${FIRM.address.join(", ")}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(FIRM.mapQuery)}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
          <Reveal className="form-card">
            {status === 'sent' ? (
              <div className="success">
                <h3>Thank you, {form.name}!</h3>
                <p>Your enquiry has been sent. We'll get back to you shortly. For anything urgent, message us on WhatsApp.</p>
                <a className="btn btn-wa" href={`${FIRM.whatsappUrl}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={16} /> Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3>Send an enquiry</h3>
                <div className="row2">
                  <label>
                    Full name *<input required value={form.name} onChange={set('name')} />
                  </label>
                  <label>
                    Email *<input type="email" required value={form.email} onChange={set('email')} />
                  </label>
                </div>
                <div className="row2">
                  <label>
                    Phone
                    <input type="tel" value={form.phone} onChange={set('phone')} />
                  </label>
                  <label>
                    Service category
                    <select value={form.service} onChange={set('service')}>
                      {SERVICES.map((s) => (
                        <option key={s.id}>{s.title}</option>
                      ))}
                      <option>Other</option>
                    </select>
                  </label>
                </div>
                <label>
                  Subject *<input required value={form.subject} onChange={set('subject')} />
                </label>
                <label>
                  Message *<textarea required rows={5} value={form.message} onChange={set('message')} />
                </label>
                {status === 'error' && <SendError text={text} />}
                <button className="btn btn-primary full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'} <Send size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page not found" text="The page you're looking for doesn't exist.">
      <Link to="/" className="btn btn-gold">
        Back to home <ArrowRight size={18} />
      </Link>
    </PageHero>
  );
}
