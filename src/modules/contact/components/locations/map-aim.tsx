/**
 * The map's aim, after the home hero's crosshair cursor: hairlines through the pointer across the map, a
 * gap and a small square at the centre, the pointer's longitude on the bottom edge, its latitude on the
 * right, and the nearest city's distance beside it. Driven by effects/locations/map-aim.ts (mouse only).
 */
export function MapAim() {
  return (
    <div className="loc__aim" aria-hidden="true" data-map-aim="">
      <i className="loc__aim-line loc__aim-line--l"></i>
      <i className="loc__aim-line loc__aim-line--r"></i>
      <i className="loc__aim-line loc__aim-line--t"></i>
      <i className="loc__aim-line loc__aim-line--b"></i>
      <i className="loc__aim-box"></i>
      <span className="loc__aim-tag loc__aim-tag--lon" data-aim-lon=""></span>
      <span className="loc__aim-tag loc__aim-tag--lat" data-aim-lat=""></span>
      <span className="loc__aim-tag loc__aim-tag--near" data-aim-near=""></span>
    </div>
  );
}
