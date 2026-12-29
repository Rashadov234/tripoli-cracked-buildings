import { neighbourhoodsById } from '../data/neighbourhoods.js';

/*
 * The address after "#" decides what is shown:
 *   (nothing) or #map   the map
 *   #al-sweiqa          one neighbourhood (any id in data/neighbourhoods.js)
 *   #register           the map, scrolled down to the register at the end
 *
 * Hash addresses need no server setup, so the site works on any static host.
 */
export const MAP_HASH = '#map';
export const REGISTER_HASH = '#register';

export const neighbourhoodHash = (neighbourhoodId) => `#${neighbourhoodId}`;

export function readRoute() {
  const { hash } = window.location;
  if (hash === REGISTER_HASH) return { page: 'register', neighbourhoodId: null };

  const id = hash.slice(1);
  return { page: 'map', neighbourhoodId: Object.hasOwn(neighbourhoodsById, id) ? id : null };
}
