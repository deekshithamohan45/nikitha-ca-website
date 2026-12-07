import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, CheckCircle, Sparkles, FileCheck2, TrendingUp, ShieldCheck } from 'lucide-react';
import { FIRM, SERVICES, WORKFLOW, ARTICLES, PRINCIPLES } from '../data';
import { Icon, Reveal, SectionHead, Counter, fadeUp, stagger, WhatsAppIcon } from '../components/ui';
import { NewsFeed, DeadlineList } from '../components/Updates';

const WORDS = ['GST & Taxation', 'Audit & Assurance', 'Accounting', 'Business Registration', 'Payroll & Compliance'];

function Hero() {
  return (
    <section className="hero">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="grid-bg" />
      <div className="container hero-inner">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger(0.12)}>
          <motion.span variants={fadeUp} className="pill">
            <Sparkles size={14} /> CA Nikitha M Gowda · Chartered Accountant, Bengaluru
          </motion.span>
          <motion.h1 variants={fadeUp}>
            Audit, tax and advisory,
            <br />
            <span className="grad-text">done to the standard.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="lead">
            Clear, reliable support across GST and direct taxation, accounting, audit and assurance, business
            registration, payroll, and statutory compliance — with direct partner attention on every engagement.
          </motion.p>
          <motion.div variants={fadeUp} className="hero-ctas">
            <Link to="/contact" className="btn btn-gold">
              Book a consultation <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="btn btn-ghost">
              Explore services
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} className="hero-rotator">
            <span>Expertise in</span>
            <div className="rotator">
              <div className="rotator-track">
                {[...WORDS, WORDS[0]].map((w, i) => (
                  <b key={i}>{w}</b>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="hero-card main">
            <div className="hc-head">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <small>Compliance dashboard</small>
            </div>
            <div className="hc-bars">
              {[62, 85, 48, 92, 74, 88, 96].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
                />
              ))}
            </div>
            <div className="hc-rows">
              {['GSTR-1 reconciled', 'TDS challans verified', 'Books closed for the month'].map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 + i * 0.2 }}
                >
                  <CheckCircle size={16} /> {t}
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div className="hero-card float f1" animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity }}>
            <FileCheck2 size={22} />
            <div>
              <strong>ITR & GST</strong>
              <small>Filed on time</small>
            </div>
          </motion.div>
          <motion.div className="hero-card float f2" animate={{ y: [0, 14, 0] }} transition={{ duration: 6, repeat: Infinity }}>
            <ShieldCheck size={22} />
            <div>
              <strong>Audit ready</strong>
              <small>Indexed working papers</small>
            </div>
          </motion.div>
          <motion.div className="hero-card float f3" animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
            <TrendingUp size={22} />
            <div>
              <strong>Clear reporting</strong>
              <small>Monthly P&L visibility</small>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: 5, s: '', l: 'Core practice areas' },
    { n: 24, s: '+', l: 'Service scopes covered' },
    { n: 6, s: '-step', l: 'Engagement workflow' },
    { n: 100, s: '%', l: 'Partner-reviewed work' },
  ];
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.1} className="stat">
            <strong>
              <Counter to={s.n} suffix={s.s} />
            </strong>
            <span>{s.l}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ServiceCards() {
  return (
    <div className="services-grid">
      {SERVICES.map((s, i) => (
        <Reveal key={s.id} delay={i * 0.08}>
          <Link to={`/services/${s.id}`} className="service-card" style={{ '--accent': s.color }}>
            <div className="sc-icon">
              <Icon name={s.icon} size={26} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.shortDesc}</p>
            <span className="sc-link">
              Learn more <ArrowRight size={16} />
            </span>
          </Link>
        </Reveal>
      ))}
      <Reveal delay={0.4}>
        <Link to="/contact" className="service-card cta-card">
          <h3>Not sure where to start?</h3>
          <p>Share your entity type and requirement — we'll suggest the right scope.</p>
          <span className="btn btn-gold">
            Talk to us <ArrowRight size={16} />
          </span>
        </Link>
      </Reveal>
    </div>
  );
}

export function Workflow({ dark }) {
  return (
    <div className={`workflow ${dark ? 'dark' : ''}`}>
      {WORKFLOW.map((w, i) => (
        <Reveal key={w.title} delay={i * 0.08} className="wf-step">
          <span className="wf-num">{String(i + 1).padStart(2, '0')}</span>
          <h4>{w.title}</h4>
          <p>{w.detail}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Practice areas"
            title="Core services for businesses & founders"
            text="Dedicated scope, compliance workflows, and guidance across each core practice area."
            center
          />
          <ServiceCards />
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Reveal className="about-visual">
            <div className="av-card">
              <div className="av-monogram">NG</div>
              <h3>{FIRM.name}</h3>
              <p>Chartered Accountant · Bengaluru</p>
              <div className="av-tags">
                <span>GST</span>
                <span>Income Tax</span>
                <span>Audit</span>
                <span>MCA</span>
                <span>Payroll</span>
              </div>
            </div>
            <div className="av-ring" />
          </Reveal>
          <div>
            <SectionHead
              eyebrow="Bengaluru practice"
              title="Direct partner attention, grounded in verifiable records"
              text="Nikitha operates as a Chartered Accountant practice in Bengaluru, Karnataka, focused on timely reconciliations, clear audit trails, and practical compliance advice throughout the financial year."
            />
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
            <Reveal>
              <Link to="/about" className="btn btn-primary">
                About the practice <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section updates-section" id="live">
        <div className="container">
          <SectionHead
            eyebrow="Auto-updating"
            title="Latest tax & regulatory updates"
            text="Fresh GST, Income Tax, MCA and ICAI headlines plus your upcoming compliance due dates — refreshed automatically, no manual updates needed."
            center
          />
          <div className="updates-layout">
            <div>
              <NewsFeed limit={6} />
            </div>
            <aside className="calendar-panel">
              <h3>Upcoming due dates</h3>
              <DeadlineList days={45} limit={6} />
              <Link to="/updates#calendar" className="btn btn-ghost-dark">
                Full compliance calendar <ArrowRight size={16} />
              </Link>
            </aside>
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
          <SectionHead eyebrow="Knowledge centre" title="Recent notes & compliance guidance" center />
          <div className="articles-grid">
            {ARTICLES.slice(0, 3).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.1}>
                <Link to={`/updates#${a.id}`} className="article-card">
                  <span className="tag">{a.category}</span>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <div className="article-meta">
                    {a.date} · {a.readTime}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="blob b1" />
        <div className="container cta-inner">
          <Reveal>
            <h2>Speak with Nikitha regarding your engagement</h2>
            <p>Share your current status or questions with our Bengaluru desk.</p>
          </Reveal>
          <Reveal delay={0.15} className="cta-actions">
            <a href={`tel:${FIRM.phoneRaw}`} className="btn btn-gold">
              <Phone size={18} /> {FIRM.phoneDisplay}
            </a>
            <a href={FIRM.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
