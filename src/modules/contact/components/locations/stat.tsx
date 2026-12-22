/** A figure over its small label. */
export function Stat({ figure, label }: { figure: string; label: string }) {
  return (
    <p className="loc__stat">
      <span className="loc__figure">{figure}</span>
      <span className="loc__label">{label}</span>
    </p>
  );
}
