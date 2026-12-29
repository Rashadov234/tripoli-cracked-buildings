import { countBuildings } from './buildings.js';
import { neighbourhoods } from './neighbourhoods.js';
import { statuses } from './statuses.js';
import { t } from '../i18n/index.js';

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
  demolished: t('Three buildings have come down', 'ثلاثة مبانٍ هُدمت بالفعل'),
  demolition: t('40 are marked for demolition', '40 مبنى مُدرجة للهدم'),
  testing: t('13 still need testing', '13 مبنى ما زالت تحتاج إلى فحوصات'),
  evacuation: t('20 were evacuated, with no further decision', '20 مبنى أُخليت من دون أي قرار آخر'),
  restoration: t('16 are being reinforced or restored', '16 مبنى قيد التدعيم أو الترميم'),
  violation: t('One building has a violation notice', 'مبنى واحد صدر بحقه إنذار مخالفة'),
  denied: t('Two could not be inspected', 'مبنيان تعذّر الكشف عليهما'),
  blank: t('For 40 buildings, the notes are blank', '40 مبنى خانة ملاحظاتها فارغة'),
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
  label: t('Heritage', 'تراثي'),
  title: t(
    `${heritageBlank} of the 26 heritage buildings have blank notes`,
    `${heritageBlank} من أصل 26 مبنى تراثياً ملاحظاتها فارغة`,
  ),
  detail: t(
    `That compares with ${otherBlank} of the 109 others. Heritage zone (P1) buildings need extra coordination with the Directorate General of Antiquities.`,
    `مقابل ${otherBlank} من أصل 109 مبانٍ أخرى. تتطلّب المباني الواقعة في المنطقة التراثية (P1) تنسيقاً إضافياً مع المديرية العامة للآثار.`,
  ),
  matches: (building) => building.isHeritage,
};

export const demolitionAndRepairTopic = {
  id: 'demolition-and-repair',
  label: t('Demolition and repair', 'هدم وترميم'),
  title: t(
    `${demolitionAndRepair} buildings have a demolition call and repair papers`,
    `${demolitionAndRepair} مبنى تجمع بين توصية بالهدم وأوراق ترميم`,
  ),
  detail: t(
    'Their notes mention a repair permit, an application or reinforcement work, and also call for full or partial demolition. This is our reading of the notes.',
    'تذكر ملاحظاتها رخصة ترميم أو طلباً قيد المعالجة أو أعمال تدعيم، وتوصي في الوقت نفسه بالهدم الكلي أو الجزئي. هذه قراءتنا نحن للملاحظات.',
  ),
  matches: (building) => building.hasDemolitionAndRepair,
};

/** Only reachable from the "43" card at the top of the page. */
export const allDemolitionTopic = {
  id: 'all-demolition',
  label: t('Ordered or already demolished', 'مقرَّر هدمها أو هُدمت'),
  title: t('43 are ordered down or already gone', '43 مبنى تقرَّر هدمها أو هُدمت بالفعل'),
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
    title: t(
      `${westOfRiver} of 135 stand west of the Abu Ali river`,
      `${westOfRiver} من أصل 135 مبنى تقع غرب نهر أبو علي`,
    ),
    intro: t(
      'Each cluster is a neighbourhood, placed roughly where it sits in the city. Click one to walk in.',
      'كل مجموعة هي حيّ، موضوعة تقريباً في مكانها من المدينة. اضغط على أي حيّ للدخول إليه.',
    ),
  },
  stacks: {
    title: t(
      'Five neighbourhoods hold 115 of the 135 buildings',
      'خمسة أحياء تضمّ 115 من أصل 135 مبنى',
    ),
    intro: t(
      'Every building, stacked by neighbourhood on the same scale, so you can compare them.',
      'كل المباني مكدّسة حسب الحي وبالمقياس نفسه، لتسهل المقارنة بينها.',
    ),
  },
};
