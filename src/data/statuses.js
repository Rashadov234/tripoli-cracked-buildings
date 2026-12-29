import { t } from '../i18n/index.js';

/*
 * The eight statuses, in the order used across the site
 * (filter buttons, stacks on the map, register filter).
 *
 * label         - short name shown on the page
 * officialLabel - name used by Gherbal's registry
 * color         - color of the building icon
 */
export const statuses = [
  {
    id: 'demolished',
    label: t('Demolished', 'مُهدَّم'),
    officialLabel: t('Demolished (Executed)', 'مُهدَّم (مُنفَّذ)'),
    color: '#8f2f2f',
  },
  {
    id: 'demolition',
    label: t('Demolition ordered or proposed', 'هدم مقرَّر أو مقترح'),
    officialLabel: t('Demolition Ordered/Proposed', 'هدم مقرَّر/مقترح'),
    color: '#c65a5a',
  },
  {
    id: 'testing',
    label: t('Testing required', 'يتطلّب فحوصات'),
    officialLabel: t('Testing Required', 'يتطلّب فحوصات'),
    color: '#e08a00',
  },
  {
    id: 'evacuation',
    label: t('Evacuation only', 'إخلاء فقط'),
    officialLabel: t('Evacuation Only', 'إخلاء فقط'),
    color: '#8a76c9',
  },
  {
    id: 'restoration',
    label: t('Under restoration', 'قيد الترميم'),
    officialLabel: t('Reinforcement & Restoration (In Progress)', 'تدعيم وترميم (قيد التنفيذ)'),
    color: '#3f9d6d',
  },
  {
    id: 'violation',
    label: t('Violation notice', 'إنذار مخالفة'),
    officialLabel: t('Violation / Notice', 'مخالفة / إنذار'),
    color: '#1e3a5f',
  },
  {
    id: 'denied',
    label: t('Inspection denied', 'تعذّر الكشف'),
    officialLabel: t('Inspection Denied', 'تعذّر الكشف'),
    color: '#64748b',
  },
  {
    id: 'blank',
    label: t('No notes', 'بلا ملاحظات'),
    officialLabel: t('No Notes', 'بلا ملاحظات'),
    color: '#8fa3b5',
  },
];

export const statusesById = Object.fromEntries(statuses.map((status) => [status.id, status]));

/** Position of each status in the list above, used for sorting. */
export const statusOrder = Object.fromEntries(statuses.map((status, index) => [status.id, index]));
