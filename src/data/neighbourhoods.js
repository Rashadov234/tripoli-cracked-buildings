import { buildings } from './buildings.js';
import { isArabic } from '../i18n/index.js';

/*
 * The eleven neighbourhoods, from most to fewest buildings.
 *
 * id                - used in buildings.json and in the page address (#al-sweiqa)
 * name, nameAr      - full name in English and Arabic
 * mapName, mapNameAr - shorter name for the map, when there is one
 * mapX, mapY        - rough position on the schematic map, in percent
 * isEastOfRiver     - side of the Abu Ali river, used to keep labels off the water
 */
const places = [
  {
    id: 'zeitoun-tripoli',
    name: 'Zeitoun Tripoli',
    nameAr: 'الزيتون - طرابلس',
    mapName: 'Zeitoun',
    mapNameAr: 'الزيتون',
    mapX: 43,
    mapY: 72,
  },
  { id: 'al-sweiqa', name: 'Al-Sweiqa', nameAr: 'السويقة', mapX: 46, mapY: 38 },
  {
    id: 'bassatine-tripoli',
    name: 'Bassatine Tripoli',
    nameAr: 'بساتين طرابلس',
    mapName: 'Bassatine',
    mapNameAr: 'البساتين',
    mapX: 54,
    mapY: 78,
  },
  { id: 'al-qobbeh', name: 'Al-Qobbeh', nameAr: 'القبة', mapX: 77, mapY: 43, isEastOfRiver: true },
  {
    id: 'bab-al-tebbaneh',
    name: 'Bab al-Tebbaneh',
    nameAr: 'باب التبانة',
    mapX: 66,
    mapY: 33,
    isEastOfRiver: true,
  },
  { id: 'al-haddadine', name: 'Al-Haddadine', nameAr: 'الحدادين', mapX: 37, mapY: 37 },
  { id: 'al-mahatra', name: 'Al-Mahatra', nameAr: 'المهاترة', mapX: 50, mapY: 48 },
  { id: 'al-hadid', name: 'Al-Hadid', nameAr: 'الحديد', mapX: 41, mapY: 50 },
  { id: 'al-tal', name: 'Al-Tal', nameAr: 'التل', mapX: 43, mapY: 23 },
  { id: 'al-remmaneh', name: 'Al-Remmaneh', nameAr: 'الرمانة', mapX: 31, mapY: 47 },
  { id: 'al-zahiriyeh', name: 'Al-Zahiriyeh', nameAr: 'الزاهرية', mapX: 26, mapY: 27 },
];

/** `name` and `mapName` hold the text for the language of the page. */
export const neighbourhoods = places.map(({ name, nameAr, mapName, mapNameAr, ...place }) => ({
  isEastOfRiver: false,
  ...place,
  name: isArabic ? nameAr : name,
  mapName: isArabic ? (mapNameAr ?? nameAr) : (mapName ?? name),
  buildings: buildings.filter((building) => building.neighbourhoodId === place.id),
}));

export const neighbourhoodsById = Object.fromEntries(
  neighbourhoods.map((neighbourhood) => [neighbourhood.id, neighbourhood]),
);
