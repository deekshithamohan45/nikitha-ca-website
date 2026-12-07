import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Receipt, Calculator, ShieldCheck, Building2, Users, BadgeCheck, FileSearch, CalendarCheck, Scale, Circle } from 'lucide-react';

const Icons = { Receipt, Calculator, ShieldCheck, Building2, Users, BadgeCheck, FileSearch, CalendarCheck, Scale };
import { getNews } from '../lib/updates';

export const Icon = ({ name, ...props }) => {
  const C = Icons[name] || Circle;
  return <C {...props} />;
};

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = (s = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: s } },
});

export function Reveal({ children, delay = 0, className, as = 'div', y = 32 }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHead({ eyebrow, title, text, center, light }) {
  return (
    <Reveal className={`section-head ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="page-hero">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="container">
        <motion.div initial="hidden" animate="show" variants={stagger(0.12)}>
          {eyebrow && (
            <motion.span variants={fadeUp} className="eyebrow light">
              {eyebrow}
            </motion.span>
          )}
          <motion.h1 variants={fadeUp}>{title}</motion.h1>
          {text && <motion.p variants={fadeUp}>{text}</motion.p>}
          {children && <motion.div variants={fadeUp}>{children}</motion.div>}
        </motion.div>
      </div>
    </section>
  );
}

export function Counter({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / (duration * 1000));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

// Live news hook: loads cached/fresh headlines and refreshes automatically.
export function useNews(refreshMinutes = 15) {
  const [state, setState] = useState({ items: [], at: null, loading: true });
  const load = async (force = false) => {
    setState((s) => ({ ...s, loading: true }));
    const r = await getNews({ force });
    setState({ items: r.items, at: r.at, loading: false });
  };
  useEffect(() => {
    load();
    const id = setInterval(() => load(true), refreshMinutes * 60 * 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ...state, refresh: () => load(true) };
}
