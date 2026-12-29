import { buildings } from './buildings.js';

/*
 * The eleven neighbourhoods, from most to fewest buildings.
 *
 * id                - used in buildings.json and in the page address (#al-sweiqa)
 * mapName           - shorter name for the map, when there is one
 * mapX, mapY        - rough position on the schematic map, in percent
 * isEastOfRiver     - side of the Abu Ali river, used to keep labels off the water
 */
const places = [
  { id: 'zeitoun-tripoli', name: 'Zeitoun Tripoli', mapName: 'Zeitoun', mapX: 43, mapY: 72 },
  { id: 'al-sweiqa', name: 'Al-Sweiqa', mapX: 46, mapY: 38 },
  { id: 'bassatine-tripoli', name: 'Bassatine Tripoli', mapName: 'Bassatine', mapX: 54, mapY: 78 },
  { id: 'al-qobbeh', name: 'Al-Qobbeh', mapX: 77, mapY: 43, isEastOfRiver: true },
  { id: 'bab-al-tebbaneh', name: 'Bab al-Tebbaneh', mapX: 66, mapY: 33, isEastOfRiver: true },
  { id: 'al-haddadine', name: 'Al-Haddadine', mapX: 37, mapY: 37 },
  { id: 'al-mahatra', name: 'Al-Mahatra', mapX: 50, mapY: 48 },
  { id: 'al-hadid', name: 'Al-Hadid', mapX: 41, mapY: 50 },
  { id: 'al-tal', name: 'Al-Tal', mapX: 43, mapY: 23 },
  { id: 'al-remmaneh', name: 'Al-Remmaneh', mapX: 31, mapY: 47 },
  { id: 'al-zahiriyeh', name: 'Al-Zahiriyeh', mapX: 26, mapY: 27 },
];

export const neighbourhoods = places.map((place) => ({
  mapName: place.name,
  isEastOfRiver: false,
  ...place,
  buildings: buildings.filter((building) => building.neighbourhoodId === place.id),
}));

export const neighbourhoodsById = Object.fromEntries(
  neighbourhoods.map((neighbourhood) => [neighbourhood.id, neighbourhood]),
);
