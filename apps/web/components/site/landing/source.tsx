import { repoPath } from '@/components/marketing/site-config';

/* Left: consecutive passages of examples/benchmarks/gps/source.md. Right: gps-v4.vtt. */
const PASSAGES = [
  {
    heading: 'Satellite signals and distance',
    before:
      'A receiver uses this information to determine where a satellite was and compare transmission and reception times. ',
    key: 'Signal travel time multiplied by the speed of light gives a range estimate.',
    after:
      ' The receiver’s clock offset affects these measurements, so they are called pseudoranges until the clock offset is accounted for.',
    at: '0:37',
    said: 'Your phone notes when that signal arrives, so travel time multiplied by the speed of light gives a range estimate.',
    line: 'M3 20C28 8 62 31 137 19',
  },
  {
    heading: 'Why several satellites are needed',
    before:
      'Several independent range constraints narrow the possibilities. A flat circle-intersection drawing can illustrate the idea, but ',
    key: 'must be labelled a two-dimensional schematic:',
    after: ' real GPS uses three spatial dimensions.',
    at: '0:56',
    said: 'This picture is a two-dimensional schematic. One range places you on a circle around its satellite.',
    line: 'M3 17C40 30 84 7 137 21',
  },
  {
    heading: 'Precision and the phone',
    before: 'Satellite atomic clocks supply precise timing. ',
    key: 'A phone need not carry an atomic clock: the receiver solves its clock offset along with position.',
    after: ' The navigation app then places that position on a map.',
    at: '1:27',
    said: 'Four independent measurements from four satellites in suitable positions are solved together for all four at once, so your phone needs no atomic clock of its own.',
    line: 'M3 22C34 10 80 32 137 17',
  },
];

export function Source() {
  const file = repoPath('blob/main/examples/benchmarks/gps/source.md');
  return (
    <section className="lp-source" aria-labelledby="source-title">
      <div className="site-gutter">
        <h2 id="source-title" className="site-heading">
          It teaches what your source says.
        </h2>
        <p className="site-lede">
          Inkcast wrote the GPS film from a one-page document, which also listed what to draw, and
          the film was edited afterwards. These are three passages from the document, and what the
          narrator says for each. Yours can be notes, a PDF, a Word or Markdown file, or a public
          web page.
        </p>
        <div className="lp-pairs">
          <p className="lp-pairs-head" aria-hidden>
            <span>In the document</span>
            <span>In the film</span>
          </p>
          {PASSAGES.map((passage) => (
            <div className="lp-pair" key={passage.heading}>
              <div className="lp-sheet">
                <h3>{passage.heading}</h3>
                <p>
                  {passage.before}
                  <mark>{passage.key}</mark>
                  {passage.after}
                </p>
              </div>
              <svg viewBox="0 0 140 40" aria-hidden>
                <path d={passage.line} />
              </svg>
              <blockquote>
                <p>{passage.said}</p>
                <footer>
                  <span className="sr-only">Said in the film at </span>
                  {passage.at}
                </footer>
              </blockquote>
            </div>
          ))}
        </div>
        {file ? (
          <p className="lp-source-link">
            <a href={file}>Read the whole document</a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
