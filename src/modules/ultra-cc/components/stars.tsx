const STAR = "12.00,5.00 13.82,9.89 19.04,10.11 14.95,13.36 16.35,18.39 12.00,15.50 7.65,18.39 9.05,13.36 4.96,10.11 10.18,9.89";

/** A score out of five as five square stars, the last one filled as far as the score goes. Decorative: the figure is
    in the text beside it. */
export function Stars({ rating }: { rating: number }) {
  return (
    <svg className="uc-stars" viewBox="0 0 132 24" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 27} 0)`}>
          <rect className="uc-stars__off" width={24} height={24} />
          <rect className="uc-stars__on" width={24 * Math.min(1, Math.max(0, rating - i))} height={24} />
          <polygon points={STAR} />
        </g>
      ))}
    </svg>
  );
}
