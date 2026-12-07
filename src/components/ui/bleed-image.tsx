/**
 * An exported Figma layer whose file runs past its box (stroke or glow overflow): the image fills a
 * wrapper inset by negative percentages so the art lines up with the box.
 */
export function BleedImage({ src, inset, decoding, loading }: { src: string; inset: string; decoding?: "async"; loading?: "lazy" }) {
  return (
    <span className="pc__b" style={{ inset }}>
      <img src={src} alt="" decoding={decoding} loading={loading} />
    </span>
  );
}
