import { Link, useParams, Navigate } from 'react-router-dom';
import { marked } from 'marked';
import { ArrowLeft, ArrowRight, Check, Phone, MapPin, CalendarDays, Clock3, User } from 'lucide-react';
import { FIRM, SERVICES, LOCATIONS, GENERAL_FAQS } from '../data';
import { ARTICLES } from '../lib/articles';
import { Reveal, SectionHead, PageHero, WhatsAppIcon } from '../components/ui';
import { ServiceCards, Workflow } from './Home';
import { Faq } from './Pages';

function ContactBox({ title = 'Speak with Nikitha', text = 'Share your requirement — we will suggest the right scope.' }) {
  return (
    <Reveal className="side-card dark">
      <h3 className="side-h">{title}</h3>
      <p>{text}</p>
      <a href={`tel:${FIRM.phoneRaw}`} className="btn btn-gold">
        <Phone size={16} /> Call now
      </a>
      <a href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
        <WhatsAppIcon size={16} /> WhatsApp
      </a>
    </Reveal>
  );
}

/* ---------------- Article ---------------- */
export function ArticlePage() {
  const { id } = useParams();
  const a = ARTICLES.find((x) => x.id === id);
  if (!a) return <Navigate to="/updates" replace />;
  const others = ARTICLES.filter((x) => x.id !== a.id).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={a.category} title={a.title} text={a.summary}>
        <div className="article-hero-meta">
          <span>
            <CalendarDays size={15} /> {a.dateLabel}
          </span>
          <span>
            <Clock3 size={15} /> {a.readTime}
          </span>
          <span>
            <User size={15} /> {a.source}
          </span>
        </div>
      </PageHero>
      <section className="section">
        <div className="container detail-grid">
          <article>
            <Reveal className="prose">
              <div dangerouslySetInnerHTML={{ __html: marked.parse(a.body) }} />
            </Reveal>
            <p className="fine">
              This note is for general information and is not formal tax, audit or legal advice. Rules change — please
              verify on official portals or speak with us about your situation.
            </p>
            <Link to="/updates" className="link-btn back-link">
              <ArrowLeft size={14} /> All updates & articles
            </Link>
          </article>
          <aside className="detail-side">
            <ContactBox />
            {others.length > 0 && (
              <Reveal className="side-card">
                <h3 className="side-h">More articles</h3>
                <ul className="other">
                  {others.map((o) => (
                    <li key={o.id}>
                      <Link to={`/articles/${o.id}`}>
                        {o.title} <ArrowRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

/* ---------------- Area (location) page ---------------- */
export function AreaPage() {
  const { id } = useParams();
  const l = LOCATIONS.find((x) => x.id === id);
  if (!l) return <Navigate to="/contact" replace />;
  return (
    <>
      <PageHero eyebrow={`Areas we serve · ${l.name}`} title={`Chartered Accountant in ${l.name}, Bengaluru`} text={l.intro[0]}>
        <div className="hero-ctas">
          <Link to="/contact" className="btn btn-gold">
            Send an enquiry <ArrowRight size={18} />
          </Link>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(FIRM.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <MapPin size={18} /> Directions to our office
          </a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container detail-grid">
          <div>
            {l.intro.slice(1).map((p) => (
              <Reveal key={p}>
                <p className="lead dark">{p}</p>
              </Reveal>
            ))}
            <SectionHead eyebrow={`For clients in ${l.name}`} title="How we can help" />
            <div className="scope-grid">
              {l.focus.map((f, i) => (
                <Reveal key={f} delay={i * 0.06} className="scope-item">
                  <span className="check" style={{ background: 'var(--green)' }}>
                    <Check size={16} />
                  </span>
                  <div>
                    <p className="scope-text">{f}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <aside className="detail-side">
            <ContactBox title={`CA near ${l.name}`} text={`Our office is in ${FIRM.location}. Meet in person or share documents online.`} />
            <Reveal className="side-card">
              <h3 className="side-h">Other areas</h3>
              <ul className="other">
                {LOCATIONS.filter((x) => x.id !== l.id).map((x) => (
                  <li key={x.id}>
                    <Link to={`/areas/${x.id}`}>
                      CA in {x.name} <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Practice areas" title={`Services for ${l.name} businesses & individuals`} center />
          <ServiceCards />
        </div>
      </section>
      <section className="section dark-section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Six-step engagement workflow" center light />
          <Workflow dark />
        </div>
      </section>
    </>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions"
        text="Quick answers on GST, income tax, audits, registrations and how we work. For advice on your situation, get in touch."
      />
      <section className="section">
        <div className="container detail-grid">
          <div>
            <SectionHead eyebrow="General" title="Common questions" />
            {GENERAL_FAQS.map((f) => (
              <Faq key={f.q} {...f} />
            ))}
            {SERVICES.map((s) => (
              <div key={s.id}>
                <SectionHead eyebrow="Service FAQs" title={`${s.title} questions`} />
                {s.faqs.map((f) => (
                  <Faq key={f.q} {...f} />
                ))}
                <Link to={`/services/${s.id}`} className="link-btn">
                  More on {s.title} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
            <p className="fine">
              Answers are general information, not formal tax, audit or legal advice. Limits and due dates can change —
              please confirm for your situation.
            </p>
          </div>
          <aside className="detail-side">
            <ContactBox title="Have another question?" text="Ask us directly by call, WhatsApp or the enquiry form." />
          </aside>
        </div>
      </section>
    </>
  );
}
