import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, ExternalLink, CalendarClock, Newspaper, AlertCircle } from 'lucide-react';
import { useNews } from './ui';
import { getUpcomingDeadlines, timeAgo } from '../lib/updates';
import { OFFICIAL_PORTALS } from '../data';

const TOPICS = ['All', 'Official', 'GST', 'Income Tax', 'MCA', 'ICAI'];

export function NewsFeed({ limit = 9, filters = true }) {
  const { items, at, loading, refresh } = useNews();
  const [topic, setTopic] = useState('All');
  const shown = useMemo(
    () => items.filter((i) => topic === 'All' || i.topic === topic).slice(0, limit),
    [items, topic, limit]
  );
  return (
    <div className="newsfeed">
      <div className="newsfeed-bar">
        {filters && (
          <div className="chips">
            {TOPICS.map((t) => (
              <button key={t} className={`chip ${topic === t ? 'active' : ''}`} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
        )}
        <div className="refresh">
          <span className="live-dot" />
          <span>{at ? `Updated ${timeAgo(at)} · refreshes automatically` : 'Fetching latest…'}</span>
          <button onClick={refresh} aria-label="Refresh" className={loading ? 'spin' : ''}>
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {loading && !items.length ? (
        <div className="news-grid">
          {Array.from({ length: Math.min(limit, 6) }).map((_, i) => (
            <div key={i} className="news-card skeleton" />
          ))}
        </div>
      ) : shown.length ? (
        <motion.div layout className="news-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((n, i) => (
              <motion.a
                layout
                key={n.link}
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="news-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="news-meta">
                  <span className={`tag tag-${n.topic.replace(' ', '').toLowerCase()}`}>{n.topic}</span>
                  <span>{timeAgo(n.date)}</span>
                </div>
                <h4>{n.title}</h4>
                <div className="news-src">
                  <Newspaper size={14} /> {n.source || 'News'} <ExternalLink size={13} />
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="news-empty">
          <AlertCircle size={20} />
          <p>Live headlines couldn't be loaded right now. Check the official portals directly:</p>
          <div className="portal-links">
            {OFFICIAL_PORTALS.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            ))}
          </div>
        </div>
      )}
      <p className="fine">
        Headlines are pulled automatically from public news sources for general awareness. Always verify notifications on
        official portals before acting.
      </p>
    </div>
  );
}

export function DeadlineList({ days = 60, limit = 8 }) {
  const list = getUpcomingDeadlines(days).slice(0, limit);
  return (
    <div className="deadlines">
      {list.map((d, i) => (
        <motion.div
          key={d.title + d.date}
          className={`deadline ${d.daysLeft <= 3 ? 'urgent' : d.daysLeft <= 10 ? 'soon' : ''}`}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
        >
          <div className="dl-date">
            <strong>{d.date.getDate()}</strong>
            <span>{d.date.toLocaleDateString('en-IN', { month: 'short' })}</span>
          </div>
          <div className="dl-body">
            <span className="tag">{d.tag}</span>
            <p>{d.title}</p>
          </div>
          <div className="dl-left">
            <CalendarClock size={14} />
            {d.daysLeft === 0 ? 'Today' : d.daysLeft === 1 ? 'Tomorrow' : `${d.daysLeft} days`}
          </div>
        </motion.div>
      ))}
      <p className="fine">
        Statutory default due dates, recalculated daily. Government extensions may apply — confirm on the official portal.
      </p>
    </div>
  );
}
