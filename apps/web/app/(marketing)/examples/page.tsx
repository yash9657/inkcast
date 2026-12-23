import type { Metadata } from 'next';
import { Examples } from '@/components/site/examples';

const title = 'Example films';
const description =
  'Six narrated, hand-drawn films from Inkcast, in five pens and three shapes, with a plain note on who wrote and drew each one.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/examples' },
  openGraph: { title: `${title} · Inkcast`, description, siteName: 'Inkcast', type: 'website' },
};

export default function ExamplesPage() {
  return <Examples />;
}
