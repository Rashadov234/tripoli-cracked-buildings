import { statuses, statusesById } from '../data/statuses.js';

/*
 * The small building icons: one per status, each as an apartment block and as a heritage house.
 * BuildingIconSprite defines them once on the page. BuildingIcon points to one of them, which
 * keeps the page light with 135 buildings on screen.
 */

const VIEW_BOX = '0 0 40 56';
const HERITAGE_OUTLINE = 'M2 20 20 5 38 20H35V56H5V20Z';
const APARTMENT_OUTLINE = 'M5 10H35V56H5Z';
const CRACK = 'M22 9 17 20 25 27 16 37 23 45 18 56';

const iconId = (statusId, isHeritage) =>
  `icon-${statusId}-${isHeritage ? 'heritage' : 'apartment'}`;

/* ---------- Parts ---------- */

const HeritageWindows = ({ color }) => (
  <path
    d="M10 37V29a2.5 2.5 0 0 1 5 0V37ZM17.5 37V27a2.5 2.5 0 0 1 5 0V37ZM25 37V29a2.5 2.5 0 0 1 5 0V37ZM16 56V47a4 4 0 0 1 8 0V56Z"
    fill={color}
  />
);

const ApartmentWindows = ({ color }) =>
  [16, 25, 34, 43].map((y) =>
    [9.5, 17.5, 25.5].map((x) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="5" height="5.5" fill={color} />
    )),
  );

/** What is drawn on top of the building for each status. The others need nothing. */
const statusMarks = {
  // A crack from roof to ground.
  demolition: (
    <>
      <path d={CRACK} fill="none" stroke="#fff" strokeWidth="4" />
      <path d={CRACK} fill="none" stroke="#5a1f1f" strokeWidth="1.8" />
    </>
  ),
  // A magnifying glass.
  testing: (
    <>
      <circle cx="20" cy="33" r="9.5" fill="#fff" stroke="#6d4300" strokeWidth="2.4" />
      <path d="M27 40 34 48" stroke="#6d4300" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M15.5 33 19 36.5 25 29.5" fill="none" stroke="#6d4300" strokeWidth="2" />
    </>
  ),
  // Scaffolding.
  restoration: (
    <path
      d="M2 8V56M38 8V56M20 8V56M0 20H40M0 32H40M0 44H40M2 32 20 20M20 44 38 32"
      fill="none"
      stroke="#164b31"
      strokeWidth="1.5"
    />
  ),
  // An extra floor and an exclamation mark.
  violation: (
    <>
      <path
        d="M5 9V1H35V9"
        fill="none"
        stroke="#1e3a5f"
        strokeWidth="1.5"
        strokeDasharray="2.5 2"
      />
      <path d="M20 20V37M20 42V45" stroke="#fff" strokeWidth="8" />
      <path d="M20 20V36M20 41V45" stroke="#f59e0b" strokeWidth="4" />
    </>
  ),
  // A padlock.
  denied: (
    <>
      <rect x="11" y="30" width="18" height="14" rx="2" fill="#fff" />
      <path d="M15 30V26a5 5 0 0 1 10 0V30" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="20" cy="37" r="2.3" fill="#334155" />
    </>
  ),
};

/* ---------- Whole icons ---------- */

/** Rubble, with a faint outline of the building that stood there. */
const DemolishedShape = ({ outline, color }) => (
  <>
    <path
      d={outline}
      fill="none"
      stroke={color}
      strokeWidth="1.2"
      strokeDasharray="2 3"
      opacity="0.6"
    />
    <path d="M1 56 6 46 12 49 17 40 24 46 29 43 34 50 39 56Z" fill={color} />
    <path d="M10 53 15 48M22 52 28 49" stroke="#fff" strokeWidth="1.5" />
  </>
);

/** Dashed outline with a question mark, for buildings without notes. */
const BlankShape = ({ outline, color }) => (
  <>
    <path d={outline} fill="#fff" stroke={color} strokeWidth="1.6" strokeDasharray="3 2.4" />
    <text x="20" y="43" textAnchor="middle" fontSize="19" fontWeight="800" fill={color}>
      ?
    </text>
  </>
);

function StandingShape({ outline, status, isHeritage }) {
  const Windows = isHeritage ? HeritageWindows : ApartmentWindows;
  // Evacuated buildings have their lights off.
  const windowColor = status.id === 'evacuation' ? '#2b2350' : '#ffffffd9';
  return (
    <>
      <path d={outline} fill={status.color} />
      <Windows color={windowColor} />
      {statusMarks[status.id]}
    </>
  );
}

function BuildingShape({ statusId, isHeritage }) {
  const status = statusesById[statusId];
  const outline = isHeritage ? HERITAGE_OUTLINE : APARTMENT_OUTLINE;

  if (statusId === 'demolished') return <DemolishedShape outline={outline} color={status.color} />;
  if (statusId === 'blank') return <BlankShape outline={outline} color={status.color} />;
  return <StandingShape outline={outline} status={status} isHeritage={isHeritage} />;
}

/* ---------- Exports ---------- */

/** Defines every icon. Must be on the page once for BuildingIcon to work. */
export const BuildingIconSprite = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    {statuses.flatMap(({ id }) =>
      [false, true].map((isHeritage) => (
        <symbol
          key={iconId(id, isHeritage)}
          id={iconId(id, isHeritage)}
          viewBox={VIEW_BOX}
          overflow="visible"
        >
          <BuildingShape statusId={id} isHeritage={isHeritage} />
        </symbol>
      )),
    )}
  </svg>
);

export const BuildingIcon = ({ statusId, isHeritage = false }) => (
  <svg viewBox={VIEW_BOX} aria-hidden="true">
    <use href={`#${iconId(statusId, isHeritage)}`} />
  </svg>
);

/** Icon of the "Heritage" topic button. */
export const HeritageIcon = () => (
  <svg viewBox={VIEW_BOX} aria-hidden="true">
    <path d="M2 24 20 8 38 24H35V56H5V24Z" fill="#dc8f7c" />
    <path d="M15 56V41a5 5 0 0 1 10 0V56Z" fill="#fff" />
  </svg>
);

/** Icon of the "Demolition and repair" topic button. */
export const DemolitionAndRepairIcon = () => (
  <svg viewBox={VIEW_BOX} aria-hidden="true">
    <path d="M5 10H20V56H5Z" fill="#c65a5a" />
    <path d="M20 10H35V56H20Z" fill="#3f9d6d" />
  </svg>
);
