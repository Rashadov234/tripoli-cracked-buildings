import { countBuildings } from './buildings.js';
import { neighbourhoods } from './neighbourhoods.js';
import { statuses } from './statuses.js';

/*
 * A topic is anything that can be lit up on the map.
 *
 * label   - name on the filter button
 * title   - heading above the map while the topic is on
 * detail  - optional sentence placed before the list of neighbourhoods
 * matches - function that says whether a building belongs to the topic
 */

const heritageBlank = countBuildings((b) => b.isHeritage && b.statusId === 'blank');
const otherBlank = countBuildings((b) => !b.isHeritage && b.statusId === 'blank');
const demolitionAndRepair = countBuildings((b) => b.hasDemolitionAndRepair);
const westOfRiver = neighbourhoods
  .filter((neighbourhood) => !neighbourhood.isEastOfRiver)
  .reduce((total, neighbourhood) => total + neighbourhood.buildings.length, 0);

const statusTitles = {
  demolished: 'Three buildings have come down',
  demolition: '40 are marked for demolition',
  testing: '13 still need testing',
  evacuation: '20 were evacuated, with no further decision',
  restoration: '16 are being reinforced or restored',
  violation: 'One building has a violation notice',
  denied: 'Two could not be inspected',
  blank: 'For 40 buildings, the notes are blank',
};

/** One topic per status. The topic id is the status id. */
export const statusTopics = statuses.map((status) => ({
  id: status.id,
  label: status.label,
  title: statusTitles[status.id],
  matches: (building) => building.statusId === status.id,
}));

export const heritageTopic = {
  id: 'heritage',
  label: 'Heritage',
  title: `${heritageBlank} of the 26 heritage buildings have blank notes`,
  detail: `That compares with ${otherBlank} of the 109 others. Heritage zone (P1) buildings need extra coordination with the Directorate General of Antiquities.`,
  matches: (building) => building.isHeritage,
};

export const demolitionAndRepairTopic = {
  id: 'demolition-and-repair',
  label: 'Demolition and repair',
  title: `${demolitionAndRepair} buildings have a demolition call and repair papers`,
  detail:
    'Their notes mention a repair permit, an application or reinforcement work, and also call for full or partial demolition. This is our reading of the notes.',
  matches: (building) => building.hasDemolitionAndRepair,
};

/** Counted in the key figures at the top of the page; not one of the topic buttons. */
export const allDemolitionTopic = {
  id: 'all-demolition',
  label: 'Ordered or already demolished',
  title: '43 are ordered down or already gone',
  matches: (building) => building.isForDemolition,
};

export const topicsById = Object.fromEntries(
  [...statusTopics, heritageTopic, demolitionAndRepairTopic, allDemolitionTopic].map((topic) => [
    topic.id,
    topic,
  ]),
);

/** Heading and text above the map when no topic is on, for each of the two views. */
export const overviewText = {
  map: {
    title: `${westOfRiver} of 135 stand west of the Abu Ali river`,
    intro:
      'Each cluster is a neighbourhood, placed roughly where it sits in the city. Click one to walk in.',
  },
  stacks: {
    title: 'Five neighbourhoods hold 115 of the 135 buildings',
    intro: 'Every building, stacked by neighbourhood on the same scale, so you can compare them.',
  },
};
