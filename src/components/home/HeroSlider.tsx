'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import s from './Hero.module.css';

// Header photos sent by the client (Dec 2026). They are 2.4:1 and the column is nearly square on
// desktop, so each one is cropped on its jewelry (pos). The earlier slides are still in public/images/hero.
type Slide = { src: string; alt: string; pos: string };
const SLIDES: Slide[] = [
  { src: '/images/hero/header-1.webp', alt: 'Eight stacked diamond, gold and pink gemstone rings on marble', pos: '80% 50%' },
  { src: '/images/hero/header-2.webp', alt: 'Emerald and diamond pendant in yellow gold', pos: '67% 50%' },
  { src: '/images/hero/header-3.webp', alt: 'Yellow gold diamond cluster ring around a linen napkin', pos: '87% 50%' },
  { src: '/images/hero/header-4.webp', alt: 'Elongated cushion diamond engagement ring on green velvet', pos: '88% 50%' },
];

const DELAY = 5000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const count = SLIDES.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => go(index + 1), DELAY);
    return () => window.clearTimeout(id);
  }, [index, paused, count, go]);

  return (
    <div
      className={s.right}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured jewelry"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`${s.photo} ${i === index ? s.current : ''}`}
          aria-hidden={i !== index}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            style={{ objectPosition: slide.pos }}
            draggable={false}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
          />
        </div>
      ))}
      <div className={s.shade} aria-hidden />
      <div className={s.dots}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? s.active : undefined}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
