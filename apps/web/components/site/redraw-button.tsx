'use client';

/** Plays the drawing in the same `[data-redraw]` block again, from the first stroke. */
export function RedrawButton() {
  return (
    <button
      type="button"
      className="site-redraw"
      onClick={(event) => {
        const drawing = event.currentTarget.closest('[data-redraw]')?.querySelector('svg');
        if (!drawing) return;
        // Off, a reflow, and on again. Replaying `getAnimations()` would leave out the
        // pen, because an animation that has ended without a fill is not in that list.
        drawing.dataset.motion = 'still';
        drawing.getBoundingClientRect();
        drawing.dataset.motion = 'play';
      }}
    >
      Draw again
    </button>
  );
}
