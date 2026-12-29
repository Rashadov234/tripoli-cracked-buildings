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
    label: 'Demolished',
    officialLabel: 'Demolished (Executed)',
    color: '#8f2f2f',
  },
  {
    id: 'demolition',
    label: 'Demolition ordered or proposed',
    officialLabel: 'Demolition Ordered/Proposed',
    color: '#c65a5a',
  },
  {
    id: 'testing',
    label: 'Testing required',
    officialLabel: 'Testing Required',
    color: '#e08a00',
  },
  {
    id: 'evacuation',
    label: 'Evacuation only',
    officialLabel: 'Evacuation Only',
    color: '#8a76c9',
  },
  {
    id: 'restoration',
    label: 'Under restoration',
    officialLabel: 'Reinforcement & Restoration (In Progress)',
    color: '#3f9d6d',
  },
  {
    id: 'violation',
    label: 'Violation notice',
    officialLabel: 'Violation / Notice',
    color: '#1e3a5f',
  },
  {
    id: 'denied',
    label: 'Inspection denied',
    officialLabel: 'Inspection Denied',
    color: '#64748b',
  },
  {
    id: 'blank',
    label: 'No notes',
    officialLabel: 'No Notes',
    color: '#8fa3b5',
  },
];

export const statusesById = Object.fromEntries(statuses.map((status) => [status.id, status]));

/** Position of each status in the list above, used for sorting. */
export const statusOrder = Object.fromEntries(statuses.map((status, index) => [status.id, index]));
