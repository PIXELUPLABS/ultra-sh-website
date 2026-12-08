interface GlyphFieldProps {
  /** cell size in rem on desktop, and on tablets (601–900px) / phones (≤600px) when different */
  cell: number;
  cellTablet?: number;
  cellPhone?: number;
  /** glyph colour */
  color: string;
  /** keep the cell size even when it is larger than the library's default (by default a field never has
      fewer than its 27 default rows, however large the cell asked for) */
  exactCell?: boolean;
  /** denser glyphs along the field's stepped outline (hero) */
  outline?: boolean;
  /** cursor style over the field: the library's crosshair by default, "system" for the OS arrow */
  cursor?: "system";
  /** hover heat spot size (× the tool's) */
  hover?: number;
  /** false: idle motion only, no hover heat, cursor or ripples */
  interactive?: false;
  hidden?: boolean;
}

/**
 * Canvas for a live Beam Loop glyph field. The canvas only carries its settings; it is started by
 * lib/glyph-field once the page runs, and its host (`[data-glyph-host]`) gets .is-live when it does.
 */
export function GlyphField({ cell, cellTablet, cellPhone, color, exactCell, outline, cursor, hover, interactive, hidden }: GlyphFieldProps) {
  return (
    <canvas
      className="glyph-live"
      data-glyph-field=""
      {...(interactive === false && { "data-glyph-interactive": "false" })}
      data-glyph-cell={cell}
      {...(cellTablet !== undefined && { "data-glyph-cell-tab": cellTablet })}
      {...(cellPhone !== undefined && { "data-glyph-cell-phone": cellPhone })}
      {...(exactCell && { "data-glyph-cell-exact": "" })}
      {...(outline && { "data-glyph-outline": "" })}
      data-glyph-color={color}
      {...(cursor && { "data-glyph-cursor": cursor })}
      {...(hover !== undefined && { "data-glyph-hover": hover })}
      {...(hidden && { "aria-hidden": true })}
    ></canvas>
  );
}
