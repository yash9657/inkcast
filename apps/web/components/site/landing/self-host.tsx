import { repoUrl } from '@/components/marketing/site-config';
import { hosted } from '../deployment';

/* The same commands as the README's quickstart, through `pnpm cast` so none needs a
 * global install. */
const COMMANDS = `pnpm install
pnpm exec playwright install chromium
pnpm cast keys set fireworks
pnpm cast teach "gradient descent"
pnpm dev`;

export function SelfHost() {
  return (
    <section className="lp-own" id="self-host">
      <div className="lp-own-run">
        <h2 className="site-heading">Run it on your own machine.</h2>
        <pre tabIndex={0} aria-label="Commands to install and run Inkcast">
          <code>{repoUrl ? `git clone ${repoUrl}\ncd inkcast\n${COMMANDS}` : COMMANDS}</code>
        </pre>
        <p>
          The studio opens at localhost:3000. You need Node 22, pnpm and ffmpeg. The key is for the
          model that writes the lesson, and the provider bills you for it directly.
        </p>
      </div>
      <div className="lp-own-limits">
        <h2 className="site-heading">What it does badly.</h2>
        <dl>
          <div>
            <dt>History and stories</dt>
            <dd>
              It is strong on maths, computing, physics, economics and statistics. Drawn characters
              do not stay the same person from scene to scene.
            </dd>
          </div>
          <div>
            <dt>A bare topic with no model key</dt>
            <dd>
              It will run, but without a model it can only rearrange what you give it. Give it notes
              or a document.
            </dd>
          </div>
          {hosted ? (
            <div>
              <dt>Long films on this site</dt>
              <dd>
                Films made here run up to about 75 seconds. Longer ones, and scene-by-scene edits,
                need the version you run yourself.
              </dd>
            </div>
          ) : (
            <div>
              <dt>Long films</dt>
              <dd>
                The longest setting is a deep dive of about two and a half minutes. Split a bigger
                subject into several films.
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
