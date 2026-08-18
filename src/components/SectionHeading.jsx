/**
 * The section masthead: a metadata rail, then the label at display size
 * running edge to edge as a marquee.
 *
 * The marquee itself is aria-hidden and the heading carries an sr-only copy of
 * the label - the visual repeat is one word said many times, which is a
 * texture, not content, and reading it aloud six times would be nonsense.
 */
export default function SectionHeading({ index, label, meta, id }) {
  // Two identical halves; the -50% keyframe lands exactly on the seam.
  const half = (
    <>
      <span className="display-lg">{label}</span>
      <span className="display-lg display-outline">{label}</span>
      <span className="display-lg display-outline">{label}</span>
    </>
  );

  return (
    <header className="pb-10 pt-24 sm:pt-32">
      <div className="container-page mb-6 flex items-center gap-4">
        <span className="hud-accent">{index}</span>
        <span aria-hidden="true" className="h-px flex-1 rule-dotted" />
        {meta && <span className="hud">{meta}</span>}
      </div>

      <h2 id={id} className="text-accent-text">
        <span className="sr-only">{label}</span>
        <span aria-hidden="true" className="marquee-mask block">
          <span className="marquee-track">
            {half}
            {half}
          </span>
        </span>
      </h2>
    </header>
  );
}
