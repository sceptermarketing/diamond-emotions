import Link from 'next/link';
import { LINKS, PHONE, PHONE_HREF } from '@/lib/links';
import s from './FinalCta.module.css';

/** "Ready To Sell More Bridal?" band. `light` is the ivory version for pages where a dark section sits right above it. */
export default function FinalCta({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const light = tone === 'light';
  return (
    <section className={`${s.section} ${light ? s.lightTone : ''}`}>
      <img src="/images/cta-ring.jpg" alt="" className={s.bg} loading="lazy" />
      <div className={s.shade} aria-hidden />
      <div className={s.inner}>
        <div className={s.copy}>
          <h2 className={s.title}>Ready To Sell More Bridal?</h2>
          <p className={s.sub}>Join the independent jewelers who count on Diamond Emotions for bridal, custom and fine jewelry.</p>
        </div>
        <div className={s.buttons}>
          <Link href={LINKS.becomeRetailer} className={`${s.btn} ${light ? s.dark : s.light}`}>
            <span className={s.icon} aria-hidden>
              <img src={light ? '/images/icons/badge-white.svg' : '/images/icons/badge-dark.svg'} alt="" className={s.badge} />
            </span>
            Become a Retailer
          </Link>
          <a href={PHONE_HREF} className={`${s.btn} ${s.outline}`}>
            <span className={s.icon} aria-hidden>
              <img src="/images/icons/phone-white.svg" alt="" className={s.phone} />
            </span>
            Call {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
