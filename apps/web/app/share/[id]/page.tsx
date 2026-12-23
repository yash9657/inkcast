import { cache } from 'react';
import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { Drawing, PromptBox, SiteShell } from '@/components/site';
import broken from '@/components/site/drawings/broken.json';
import unfinished from '@/components/site/drawings/unfinished.json';
import { Callout } from '@/components/ui/callout';
import { mediaUrl, parseProjectDetail, projectPath, videoUrl, type ProjectDetail } from '@/lib/api';
import { clock } from '@/components/studio/format';
import { isMeasured, totalDuration } from '@/components/studio/board';

/**
 * The public page for one finished explainer.
 *
 * The public site's chrome, no auth, no client JavaScript for playback: a native `<video>`
 * with controls, a title, and a way back to the tool. It is a server component
 * so the title and the video are in the HTML — which is the whole point, since a
 * page a crawler cannot see is a page nobody can share.
 */

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

/** Output pixel dimensions, mirroring `frameSize()` in @inkcast/core. */
function frameFor(aspect: string): { width: number; height: number } {
  if (aspect === '9:16') return { width: 1080, height: 1920 };
  if (aspect === '1:1') return { width: 1080, height: 1080 };
  return { width: 1920, height: 1080 };
}

type Shared = ProjectDetail & { base: string };

/** One fetch per request, shared between `generateMetadata` and the page. */
const load = cache(async (id: string): Promise<Shared | null> => {
  const configured = process.env.NEXT_PUBLIC_INKCAST_BASE_URL;
  let base = configured?.replace(/\/+$/, '') ?? '';
  if (!base) {
    const headerList = await headers();
    const host = headerList.get('host');
    if (!host) return null;
    const proto =
      headerList.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
    base = `${proto}://${host}`;
  }

  try {
    const res = await fetch(`${base}${projectPath(id)}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const detail = parseProjectDetail((await res.json()) as unknown, id);
    return { ...detail, base };
  } catch {
    // The studio server is the only source of truth here; if it cannot answer,
    // this is a 404 rather than a half-rendered page.
    return null;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await load(id);
  if (!data) return { title: 'Explainer not found' };

  const { project, storyboard, base } = data;
  const relativeVideo = videoUrl(project);
  const video = relativeVideo ? `${base}${relativeVideo}` : undefined;
  const relativeThumb = mediaUrl(project.id, project.thumbnailPath);
  const thumbnail = relativeThumb ? `${base}${relativeThumb}` : undefined;
  const aspect = storyboard?.meta.aspect ?? '16:9';
  const frame = frameFor(aspect);

  const description =
    storyboard?.scenes[0]?.narration.slice(0, 200) ??
    'A hand-drawn explainer, planned on one growing canvas and narrated. Made with Inkcast.';

  return {
    title: project.title,
    description,
    alternates: { canonical: `${base}/share/${id}` },
    openGraph: {
      title: project.title,
      description,
      siteName: 'Inkcast',
      type: 'video.other',
      url: `${base}/share/${id}`,
      ...(thumbnail ? { images: [{ url: thumbnail, ...frame }] } : {}),
      ...(video ? { videos: [{ url: video, type: 'video/mp4', ...frame }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description,
      ...(thumbnail ? { images: [thumbnail] } : {}),
    },
    robots: { index: true, follow: true },
  };
}

export default async function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await load(id);
  if (!data) notFound();

  const { project, storyboard } = data;
  const src = videoUrl(project);
  const poster = mediaUrl(project.id, project.thumbnailPath);
  const aspect = storyboard?.meta.aspect ?? '16:9';
  const measured = storyboard ? isMeasured(storyboard) : false;
  const duration =
    project.durationSec ?? (storyboard && measured ? totalDuration(storyboard) : undefined);
  const facts = [
    duration ? clock(duration) : null,
    storyboard ? `${storyboard.scenes.length} scenes` : null,
    project.grounding === 'document' ? 'taught from a source document' : null,
  ]
    .filter(Boolean)
    .join(', ');

  // `status` is already public. A film that failed is not on its way, so it
  // does not get the "check back" message.
  const failed = project.status === 'failed';

  return (
    <SiteShell>
      <article className="sh-film" data-shape={aspect}>
        {src ? (
          <video
            controls
            playsInline
            preload="metadata"
            src={src}
            poster={poster}
            aria-label={project.title}
            className="sh-screen"
          />
        ) : (
          <div className="sh-screen sh-waiting">
            <Drawing board={failed ? broken : unfinished} name="waiting" weight={1.3} />
          </div>
        )}

        <div className="sh-text">
          <h1>{project.title}</h1>
          {src ? null : failed ? (
            <p>This film did not finish, so there is nothing to watch.</p>
          ) : (
            <p>This film is still being drawn. Check back in a few minutes.</p>
          )}
          {facts ? <p className="sh-facts">{facts}</p> : null}
          {/* What the facts in this film rest on (plan 5.1; audit S0-a). This is the
              surface the honesty is most for: a stranger arriving at a shared link has no
              other way to tell a film built from a document somebody supplied from one
              taught out of a model's memory, and the finished mp4 looks identical either
              way. Absent renders nothing — a film cast before the pipeline recorded this
              has no answer, and `parametric` is not the honest default for it. */}
          {project.grounding === 'parametric' ? (
            <Callout tone="warning" className="text-base">
              Made from an AI model’s own knowledge, not a source document. Double-check the facts.
            </Callout>
          ) : null}
        </div>
      </article>

      <section className="sh-make site-gutter" aria-labelledby="make-title">
        <h2 id="make-title" className="site-heading">
          Made with Inkcast. Ask it something else.
        </h2>
        <p>
          Give it a question, your notes, a PDF or a link. It writes a lesson, draws it and narrates
          it as a video. It is open source.
        </p>
        <PromptBox id="topic" />
      </section>
    </SiteShell>
  );
}
