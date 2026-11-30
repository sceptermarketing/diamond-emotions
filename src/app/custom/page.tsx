import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/content/PageShell';
import Crumbs from '@/components/layout/Crumbs';
import CustomProgram from '@/components/home/CustomProgram';
import Gallery from '@/components/content/Gallery';
import { GALLERY, GALLERY_CATEGORIES } from '@/lib/content';
import { LINKS } from '@/lib/links';
import l from '@/components/content/Layout.module.css';
import c from '@/components/collection/CollectionIntro.module.css';

export const metadata: Metadata = {
  title: 'Custom Jewelry | Diamond Emotions',
  description:
    'Unique, one-of-a-kind custom jewelry for your customers: send a sketch or a style to start from, approve the CAD, receive the finished piece.',
  alternates: { canonical: LINKS.custom },
};

// The custom pieces come first, then the Custom Program, then the light "Ready To Sell More Bridal?" band
export default function CustomPage() {
  return (
    <PageShell ctaTone="light">
      <section className={l.section}>
        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Custom' }]} className={c.crumbs} />
        <div className={l.head}>
          <h1 className={l.heading}>Custom Pieces We’ve Made</h1>
          <p className={l.lead}>
            At Diamond Emotions, we craft unique, one-of-a-kind custom jewelry for customers of our retailers. Here is a
            sample of the pieces we have made. Quote a style number on your custom order to start from one, or send us your
            own design.
          </p>
        </div>
        <Gallery
          items={GALLERY}
          categories={GALLERY_CATEGORIES}
          actions={
            <>
              <Link href={LINKS.customOrder} className="btn btn-sm btn-dark">
                Start a Custom Order
              </Link>
              <Link href={LINKS.customProcess} className="btn btn-sm btn-outline">
                See How it Works
              </Link>
            </>
          }
        />
      </section>
      <CustomProgram />
    </PageShell>
  );
}
