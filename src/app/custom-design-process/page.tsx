import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/content/PageShell';
import Crumbs from '@/components/layout/Crumbs';
import Form from '@/components/forms/Form';
import { LINKS, PHONE_DISPLAY, PHONE_HREF } from '@/lib/links';
import s from '@/components/content/CustomProcess.module.css';

export const metadata: Metadata = {
  title: 'Custom Jewelry Design Process | Diamond Emotions',
  description:
    'How a Diamond Emotions custom piece is made: a drawing of your idea, a CAD for approval, then the finished masterpiece in white, rose, yellow or two-tone gold.',
  alternates: { canonical: LINKS.customProcess },
};

// Copy from the old site's "Custom Design Process" page; images sent by the client (Dec 2026, ring DER0407)
const STEPS = [
  {
    id: 'drawing',
    title: 'Drawing',
    image: '/images/process/step-1-drawing.webp',
    alt: 'Pencil sketches and a measured drawing of a three-stone engagement ring',
    text: 'We are not asking for you to be a Picasso or Van Gogh, we just want you to have an imagination. If you can visualize the art in your mind, we can help bring it to life. Send us a drawing of your idea or let us draw it for you. Now, sit back and relax, and watch your imagination soar.',
  },
  {
    id: 'cad',
    title: 'CAD',
    image: '/images/process/step-2-cad.webp',
    alt: 'Computer-aided design (CAD) sheet for three-stone engagement ring DER0407',
    text: 'Once you’ve approved the drawing, we will create a Computer-Aided Design (CAD) and show you the specs of your work of art. This will help enhance your realistic views on the piece soon coming to life. Isn’t technology great?',
  },
  {
    id: 'masterpiece',
    title: 'Masterpiece',
    image: '/images/process/step-3-masterpiece.webp',
    alt: 'Finished three-stone engagement ring with a yellow cushion center stone and half-moon side stones',
    text: 'You’ve done it! You have created your first masterpiece. From an idea in your mind, to a drawing and CAD, the illusion has now become reality. Congratulations, you are now a jewelry designer.',
  },
];

// Figma "Custom Design Process / Desktop" (916:461)
export default function CustomProcessPage() {
  return (
    <PageShell cta={false}>
      {/* 01 · How it Works: the design bench photo + the three steps */}
      <section id="how-it-works" className={s.how} aria-labelledby="how-title">
        <img
          src="/images/sketch.jpg"
          alt="Engagement ring designs being sketched in pencil at a jeweler's bench"
          width={1152}
          height={928}
          fetchPriority="high"
          className={s.howImage}
        />
        <div className={s.howIndex}>
          <Crumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Custom', href: LINKS.custom }, { label: 'Custom Design Process' }]}
            className={s.crumbs}
          />
          <p className={s.eyebrow}>Custom Design Process</p>
          <h1 id="how-title" className={s.howTitle}>
            How it Works
          </h1>
          <ol className={s.stepLinks}>
            {STEPS.map((st, i) => (
              <li key={st.id}>
                Step {i + 1}: {st.title}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 · Drawing, CAD and masterpiece */}
      <section className={s.stages} aria-label="The three steps">
        <ol className={s.stageList}>
          {STEPS.map((st, i) => (
            <li key={st.id} id={`step-${st.id}`} className={s.stage}>
              <div className={s.stageImage}>
                <img src={st.image} alt={st.alt} loading="lazy" />
              </div>
              <h3 className={s.stageTitle}>
                Step {i + 1}: {st.title}
              </h3>
              <p className={s.stageText}>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 03 · View Our Designs */}
      <section className={s.band} aria-labelledby="designs-title">
        <img src="/images/cta-ring.jpg" alt="" className={s.bandBg} loading="lazy" />
        <div className={s.bandShade} aria-hidden />
        <div className={s.bandInner}>
          <h2 id="designs-title" className={s.bandTitle}>
            Check out recent custom designs!
          </h2>
          <p className={`${s.eyebrow} ${s.eyebrowLight}`}>Find your creativity.</p>
          <Link href={LINKS.custom} className="btn btn-sm btn-light">
            View Our Designs
          </Link>
        </div>
      </section>

      {/* 04 · Custom inquiry (the Custom Order Form links here) */}
      <section id="inquiry" className={s.inquiry} aria-labelledby="ask-title">
        <div className={s.inquiryHead}>
          <p className={s.eyebrow}>Custom Design Process</p>
          <h2 id="ask-title" className={s.inquiryTitle}>
            Send a Custom Design Inquiry
          </h2>
        </div>
        <div className={s.inquiryGrid}>
          <div className={s.formCard}>
            <Form
              form="contact"
              submitLabel="Submit"
              success="Thank you — your message is on its way. Our team will be in touch shortly."
              sections={[
                {
                  fields: [
                    { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
                    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
                    { name: 'subject', label: 'Subject', required: true, wide: true, placeholder: 'Custom design' },
                    { name: 'message', label: 'Message', type: 'textarea', required: true },
                  ],
                },
              ]}
            />
          </div>
          <aside className={s.call}>
            <p className={s.eyebrow}>For Independent Jewelers</p>
            <h3 className={s.callTitle}>Let’s Talk Custom Design.</h3>
            <p className={s.callText}>Have a drawing or a design question? Call us to talk through your request.</p>
            <a href={PHONE_HREF} className="btn btn-sm btn-dark">
              Call {PHONE_DISPLAY}
            </a>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
