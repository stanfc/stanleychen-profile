import React, { useMemo, useState } from 'react';
import { getPortfolioItems } from '../data/portfolio';
import Icon from './Icon';
import LinkButton from './LinkButton';
import '../styles/portfolio.css';

export const getItems = (lang) => {
  const raw = getPortfolioItems();
  return raw.map((item) => ({
    ...item,
    title: typeof item.title === 'object' ? item.title[lang] : item.title,
    subtitle: typeof item.subtitle === 'object' ? item.subtitle[lang] : item.subtitle,
    description: typeof item.description === 'object' ? item.description[lang] : item.description,
    thumbnail: item.thumbnail
      ? item.thumbnail.startsWith('http') || item.thumbnail.startsWith('/')
        ? item.thumbnail
        : `${process.env.PUBLIC_URL}/${item.thumbnail}`
      : '',
  }));
};

// "2026-3-12" / "2026-03-12" → comparable number (invalid dates sort last)
const dateValue = (d) => {
  const [y = 0, m = 1, day = 1] = String(d || '').split('-').map((n) => parseInt(n, 10) || 0);
  return y * 10000 + m * 100 + day;
};

// Default order: explicit priority first (lower = more prominent), then newest first
export const sortByRelevance = (a, b) => {
  const pa = Number.isFinite(Number(a.priority)) && a.priority !== '' && a.priority != null ? Number(a.priority) : Infinity;
  const pb = Number.isFinite(Number(b.priority)) && b.priority !== '' && b.priority != null ? Number(b.priority) : Infinity;
  if (pa !== pb) return pa - pb;
  return dateValue(b.date) - dateValue(a.date);
};

function useAllTags(items) {
  return useMemo(() => {
    const set = new Set();
    items.forEach((i) => (i.tags || []).forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [items]);
}

const Portfolio = ({ currentLang }) => {
  const [query, setQuery] = useState('');
  const [activeTags, setActiveTags] = useState([]);

  const items = getItems(currentLang);
  const allTags = useAllTags(items);

  const filtered = useMemo(() => {
    const list = items.filter((i) =>
      (activeTags.length === 0 || activeTags.every((t) => i.tags?.includes(t))) &&
      (query.trim() === '' || `${i.title} ${i.subtitle ?? ''} ${i.description ?? ''} ${(i.tags ?? []).join(' ')}`.toLowerCase().includes(query.toLowerCase()))
    );
    return [...list].sort(sortByRelevance);
  }, [items, query, activeTags]);

  const toggleTag = (t) =>
    setActiveTags((tags) => (tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t]));

  const t = (zh, en) => (currentLang === 'zh' ? zh : en);

  return (
    <div className="card full-width portfolio">
      <h2>
        <div className="section-icon"><Icon name="grid" size={18} /></div>
        <span>{t('作品集', 'Portfolio')}</span>
      </h2>

      <label className="portfolio-search">
        <Icon name="search" size={16} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('搜尋標題、描述、標籤…', 'Search title, description, tags…')}
        />
      </label>

      {allTags.length > 0 && (
        <div className="portfolio-tags">
          {allTags.map((tag) => (
            <button
              type="button"
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`tag-chip${activeTags.includes(tag) ? ' active' : ''}`}
              aria-pressed={activeTags.includes(tag)}
            >
              #{tag}
            </button>
          ))}
          {activeTags.length > 0 && (
            <button type="button" onClick={() => setActiveTags([])} className="tag-clear">
              {t('清除標籤', 'Clear tags')}
            </button>
          )}
        </div>
      )}

      <div className="portfolio-grid">
        {filtered.map((item) => (
          <article key={item.id} className="portfolio-card">
            <div className="portfolio-thumb">
              {item.thumbnail && (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              )}
              {item.type && <span className="portfolio-type">{item.type}</span>}
            </div>
            <div className="portfolio-body">
              <h3 className="portfolio-title">{item.title}</h3>
              {item.subtitle && <div className="portfolio-subtitle">{item.subtitle}</div>}
              {item.description && <p className="portfolio-desc">{item.description}</p>}
              {item.tags && item.tags.length > 0 && (
                <div className="portfolio-card-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              )}
              <div className="portfolio-links">
                {item.links?.demo && (
                  <LinkButton href={item.links.demo}>{t('線上預覽', 'Live')}</LinkButton>
                )}
                {item.links?.github && (
                  <LinkButton href={item.links.github}>GitHub</LinkButton>
                )}
                {item.links?.video && (
                  <LinkButton href={item.links.video}>{t('影片 1', 'Video 1')}</LinkButton>
                )}
                {item.links?.video2 && (
                  <LinkButton href={item.links.video2}>{t('影片 2', 'Video 2')}</LinkButton>
                )}
                {item.links?.paper && (
                  <LinkButton href={item.links.paper}>
                    {item.links.paper.includes('openreview.net') ? 'OpenReview' : t('報告/PDF', 'Report/PDF')}
                  </LinkButton>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="portfolio-empty">
          {t('沒有符合的項目，請嘗試清除篩選或更改搜尋。', 'No items found. Try clearing filters or changing your search.')}
        </div>
      )}
    </div>
  );
};

export default Portfolio;


