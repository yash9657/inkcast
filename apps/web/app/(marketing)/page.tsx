import type { Metadata } from 'next';
import { Landing } from '@/components/site/landing';

const title = 'Inkcast: ask a question, get a hand-drawn video lesson';
const description =
  'Give Inkcast a question, your notes, a PDF or a link. It writes a lesson, draws it stroke by stroke and narrates it as a video. Open source.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, siteName: 'Inkcast', type: 'website' },
};

export default function MarketingPage() {
  return <Landing />;
}
