'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Lightbox from './Lightbox';
import s from './Gallery.module.css';

type Item = { slug: string; title: string; image: string | null; categories: string[] };

const ROWS = 3; // rows shown at first and added by each "Load More"

/** Custom-work gallery from the old site's portfolio, filterable by piece type */
export default function Gallery({ items, categories, actions }: { items: Item[]; categories: string[]; actions?: ReactNode }) {
  const [cat, setCat] = useState('All');
  // pieces per row follows the grid's breakpoints (4 / 3 / 2 across)
  const grid = useRef<HTMLUListElement>(null);
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const read = () => setCols(getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length || 4);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const PAGE = cols * ROWS;
  const [pages, setPages] = useState(1);
  const shown = PAGE * pages;
  const [zoom, setZoom] = useState<number | null>(null); // index into `photos`
  const list = useMemo(() => (cat === 'All' ? items : items.filter((i) => i.categories.includes(cat))), [items, cat]);
  // the lightbox steps through every piece with a photo in the current filter
  const photos = useMemo(() => list.filter((i) => i.image), [list]);

  return (
    <div className={s.wrap}>
      {actions && <div className={s.actions}>{actions}</div>}
      <div className={s.filters} role="group" aria-label="Filter custom pieces">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            className={`${s.chip} ${cat === c ? s.on : ''}`}
            onClick={() => {
              setCat(c);
              setPages(1);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className={s.grid} ref={grid}>
        {list.slice(0, shown).map((i) => (
          <li key={i.slug} className={s.item}>
            {i.image ? (
              <button
                type="button"
                className={s.photo}
                aria-label={`View custom piece ${i.title} larger`}
                onClick={() => setZoom(photos.indexOf(i))}
              >
                <img src={i.image} alt={`Custom piece ${i.title}`} loading="lazy" />
              </button>
            ) : (
              <span className={s.photo}>
                <span className={s.none}>Photo coming soon</span>
              </span>
            )}
            <span className={s.title}>{i.title}</span>
            <span className={s.cat}>{i.categories.join(', ')}</span>
          </li>
        ))}
      </ul>
      {zoom !== null && (
        <Lightbox
          images={photos.map((p) => ({
            src: p.image!,
            alt: `Custom piece ${p.title}`,
            caption: p.title,
            note: p.categories.join(', '),
          }))}
          index={zoom}
          onIndex={setZoom}
          onClose={() => setZoom(null)}
        />
      )}

      <div className={s.more}>
        <p aria-live="polite">
          Showing {Math.min(shown, list.length)} of {list.length} pieces
        </p>
        {shown < list.length && (
          <button type="button" className={s.load} onClick={() => setPages((p) => p + 1)}>
            Load More
          </button>
        )}
      </div>
    </div>
  );
}
