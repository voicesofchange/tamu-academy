/**
 * A small illustrative landscape shared by the imagery demonstrations (band
 * composites, spatial resolution): a river with a wetland edge, fields of
 * green crops and dry grass, bare soil, a town with roads, and an optional
 * cloud. It is generated, not observed, and every demonstration says so.
 *
 * sceneClasses(size) → a size × size array of land-cover ids, the same every
 * time, so each setting of a demonstration shows the same place.
 */
const CLASSES = ['water', 'vegetation', 'grass', 'soil', 'urban'];

function noise(x, y) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export function sceneClasses(size, { cloud = false } = {}) {
  const out = [];
  for (let y = 0; y < size; y += 1) {
    const rowOut = [];
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      // A meandering river from top-left to bottom-right.
      const riverCentre = 0.15 + v * 0.55 + 0.08 * Math.sin(v * 9);
      const d = Math.abs(u - riverCentre);
      let cls;
      if (d < 0.025) cls = 'water';
      else if (d < 0.06) cls = 'vegetation'; // wetland edge
      else if (u > 0.68 && v < 0.38) {
        // Town: a grid of buildings and roads.
        cls = (Math.floor(u * size) % 6 === 0 || Math.floor(v * size) % 6 === 0) ? 'soil' : 'urban';
      } else {
        // Fields in blocks.
        const fx = Math.floor(u * 7);
        const fy = Math.floor(v * 6);
        const r = noise(fx, fy);
        cls = r < 0.42 ? 'vegetation' : r < 0.75 ? 'grass' : 'soil';
      }
      if (cloud && (u - 0.3) ** 2 / 0.03 + (v - 0.75) ** 2 / 0.012 < 1) cls = 'cloud';
      rowOut.push(cls);
    }
    out.push(rowOut);
  }
  return out;
}

export const SCENE_CLASSES = CLASSES;
