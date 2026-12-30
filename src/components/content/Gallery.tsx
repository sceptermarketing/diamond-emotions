'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Lightbox from './Lightbox';
import s from './Gallery.module.css';

type Item = { slug: string; title: string; image: string | null };

const ROWS = 3; // rows shown at first and added by each "Load More"

/** Custom-work gallery from the old site's portfolio */
export default function Gallery({ items, actions }: { items: Item[]; actions?: ReactNode }) {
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
  // the lightbox steps through every piece with a photo
  const photos = useMemo(() => items.filter((i) => i.image), [items]);

  return (
    <div className={s.wrap}>
      {actions && <div className={s.actions}>{actions}</div>}
      <ul className={s.grid} ref={grid}>
        {items.slice(0, shown).map((i) => (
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
          </li>
        ))}
      </ul>
      {zoom !== null && (
        <Lightbox
          images={photos.map((p) => ({
            src: p.image!,
            alt: `Custom piece ${p.title}`,
            caption: p.title,
          }))}
          index={zoom}
          onIndex={setZoom}
          onClose={() => setZoom(null)}
        />
      )}

      <div className={s.more}>
        <p aria-live="polite">
          Showing {Math.min(shown, items.length)} of {items.length} pieces
        </p>
        {shown < items.length && (
          <button type="button" className={s.load} onClick={() => setPages((p) => p + 1)}>
            Load More
          </button>
        )}
      </div>
    </div>
  );
}
