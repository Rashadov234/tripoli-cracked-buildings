import { statusesById } from '../data/statuses.js';
import { t } from '../i18n/index.js';
import './BuildingDrawing.css';

/*
 * The large animated drawing in a building's file. It is a symbol: it shows the status and
 * whether the building is heritage, not what the building looks like.
 *
 * The drawing is 240 x 300, and the ground is at y = 280.
 */

const NAVY = '#1e3a5f';
const solidLine = { stroke: NAVY, strokeWidth: 2.5 };
const dashedLine = { stroke: '#8fa3b5', strokeWidth: 2.5, strokeDasharray: '8 6' };

/** Colors and lines of a building. Without notes it is only a dashed outline. */
function getPaint(status) {
  if (status.id === 'blank') {
    return {
      line: dashedLine,
      roof: '#fff',
      parapet: '#fff',
      balcony: '#fff',
      window: '#eef2f6',
      shopfront: '#eef2f6',
      door: '#eef2f6',
    };
  }
  return {
    line: solidLine,
    roof: '#dc8f7c',
    parapet: '#dbe6ec',
    balcony: '#e8eef2',
    window: '#bfe0ea',
    shopfront: '#dbe6ec',
    door: status.color,
  };
}

/* ---------- Windows ---------- */

const archedPath = ({ x, y, width, height }) => {
  const radius = width / 2;
  const bottom = y + height;
  return `M${x} ${bottom}V${y + radius}a${radius} ${radius} 0 0 1 ${width} 0V${bottom}Z`;
};

/** In an evacuated building the lights go out one window after another. */
function Window({ shape, index, isArched = false, paint, isEvacuated }) {
  const look = isEvacuated
    ? {
        className: 'drawing-window--going-dark',
        style: { animationDelay: `${0.3 + index * 0.09}s` },
      }
    : { fill: paint.window };

  return isArched ? (
    <path {...look} {...paint.line} d={archedPath(shape)} />
  ) : (
    <rect {...look} {...paint.line} {...shape} />
  );
}

/* ---------- Building types ---------- */

const heritageWindows = [
  // Upper floor, with the triple arch in the middle.
  { x: 56, y: 112, width: 24, height: 56 },
  { x: 86, y: 104, width: 20, height: 64 },
  { x: 110, y: 100, width: 20, height: 68 },
  { x: 134, y: 104, width: 20, height: 64 },
  { x: 160, y: 112, width: 24, height: 56 },
  // Ground floor, either side of the door.
  { x: 56, y: 206, width: 28, height: 44 },
  { x: 156, y: 206, width: 28, height: 44 },
];

function HeritageHouse({ paint, isEvacuated }) {
  const windows = heritageWindows.map((shape, index) => (
    <Window
      key={`${shape.x}-${shape.y}`}
      shape={shape}
      index={index}
      isArched
      paint={paint}
      isEvacuated={isEvacuated}
    />
  ));

  return (
    <>
      <path d="M28 90 72 42H168L212 90Z" fill={paint.roof} {...paint.line} />
      <rect x="40" y="90" width="160" height="190" fill="#fff" {...paint.line} />
      {windows.slice(0, 5)}
      <path d="M80 168H160V178H80Z" fill="#fff" {...paint.line} />
      {windows.slice(5)}
      <path d="M103 280V222a17 17 0 0 1 34 0V280Z" fill={paint.door} {...paint.line} />
    </>
  );
}

const WINDOWS_PER_FLOOR = 3;

function ApartmentBlock({ paint, isEvacuated, top, upperFloors }) {
  const windows = Array.from({ length: upperFloors * WINDOWS_PER_FLOOR }, (_, index) => ({
    index,
    x: 54 + (index % WINDOWS_PER_FLOOR) * 48,
    y: top + 14 + Math.floor(index / WINDOWS_PER_FLOOR) * 46,
  }));

  return (
    <>
      <rect x="40" y={top} width="160" height={280 - top} fill="#fff" {...paint.line} />
      <rect x="34" y={top - 7} width="172" height="8" fill={paint.parapet} {...paint.line} />
      {windows.map(({ index, x, y }) => (
        <g key={index}>
          <Window
            shape={{ x, y, width: 36, height: 24 }}
            index={index}
            paint={paint}
            isEvacuated={isEvacuated}
          />
          <rect x={x - 4} y={y + 22} width="44" height="9" fill={paint.balcony} {...paint.line} />
        </g>
      ))}
      <rect x="54" y="238" width="54" height="42" fill={paint.shopfront} {...paint.line} />
      <rect x="134" y="234" width="40" height="46" fill={paint.door} {...paint.line} />
    </>
  );
}

/* ---------- What each status adds ---------- */

/** A crack that runs from the roof to the ground. */
function Crack({ isHeritage }) {
  const path = `M132 ${isHeritage ? 44 : 46} 116 86 142 118 104 158 136 194 108 232 126 280`;
  const crack = { className: 'drawing-crack', pathLength: 1, d: path, fill: 'none' };
  return (
    <>
      <path {...crack} stroke="#fff" strokeWidth="13" />
      <path {...crack} stroke="#b34b4b" strokeWidth="5" />
    </>
  );
}

/** A measuring line that moves up and down the front. */
const Scanner = ({ top }) => (
  <g className="drawing-scanner">
    <path d={`M22 ${top}H218`} stroke="#e08a00" strokeWidth="4" />
    <path d={`M12 ${top - 8}h14v16h-14ZM214 ${top - 8}h14v16h-14Z`} fill="#e08a00" />
  </g>
);

const scaffoldPoles = [
  // Uprights
  'M24 282V34',
  'M80 282V34',
  'M160 282V34',
  'M216 282V34',
  // Platforms
  'M14 236H226',
  'M14 186H226',
  'M14 136H226',
  'M14 86H226',
  // Braces
  'M24 236 80 186',
  'M160 186 216 136',
  'M24 136 80 86',
];

/** Scaffolding that goes up pole by pole. */
const Scaffolding = () =>
  scaffoldPoles.map((path, index) => (
    <path
      key={path}
      className="drawing-pole"
      style={{ animationDelay: `${0.25 + index * 0.1}s` }}
      pathLength={1}
      d={path}
      fill="none"
      stroke="#2c7a52"
      strokeWidth="4"
    />
  ));

/** Three unauthorized floors that land on the roof. */
function ExtraFloors({ isHeritage }) {
  const roofTop = isHeritage ? 42 : 88;
  return [1, 2, 3].map((floor) => (
    <g key={floor} className="drawing-drop" style={{ animationDelay: `${0.05 + floor * 0.3}s` }}>
      <rect
        x="48"
        y={roofTop - 26 * floor}
        width="144"
        height="24"
        fill="#fef4e0"
        stroke="#b86f00"
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
    </g>
  ));
}

const Padlock = () => (
  <g className="drawing-drop" style={{ animationDelay: '0.4s' }}>
    <path d="M98 172V152a22 22 0 0 1 44 0V172" fill="none" stroke="#475569" strokeWidth="10" />
    <rect x="82" y="170" width="76" height="60" rx="8" fill="#64748b" />
    <circle cx="120" cy="196" r="8" fill="#fff" />
    <path d="M120 198V214" stroke="#fff" strokeWidth="6" />
  </g>
);

const QuestionMark = () => (
  <text x="120" y="212" textAnchor="middle" fontSize="96" fontWeight="800" fill="#b34b4b">
    ?
  </text>
);

/** The building (`children`) collapses into rubble and leaves a dotted outline. */
const Collapse = ({ children }) => (
  <>
    <path
      d="M40 280V45H200V280"
      fill="none"
      stroke="#8f2f2f"
      strokeWidth="2"
      strokeDasharray="4 8"
      opacity="0.55"
    />
    <g className="drawing-collapse">{children}</g>
    <g className="drawing-rubble">
      <path
        d="M14 280 40 238 66 250 92 208 122 232 148 214 178 246 202 240 228 280Z"
        fill="#b9c6d0"
        {...solidLine}
      />
      <path d="M60 280 84 244 112 262ZM128 280 150 236 186 270Z" fill="#8f2f2f" opacity="0.75" />
      <path d="M92 208 86 176M148 214 158 184" stroke={NAVY} strokeWidth="3" />
    </g>
  </>
);

/* ---------- Drawing ---------- */

export default function BuildingDrawing({ ref, statusId, isHeritage }) {
  const status = statusesById[statusId];
  const paint = getPaint(status);
  const isEvacuated = statusId === 'evacuation';

  // A block with a violation notice is one floor lower, to leave room for the extra floors.
  const isViolation = statusId === 'violation';
  const apartmentTop = isViolation ? 95 : 45;
  const top = isHeritage ? 90 : apartmentTop;

  const house = isHeritage ? (
    <HeritageHouse paint={paint} isEvacuated={isEvacuated} />
  ) : (
    <ApartmentBlock
      paint={paint}
      isEvacuated={isEvacuated}
      top={apartmentTop}
      upperFloors={isViolation ? 3 : 4}
    />
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 300"
      role="img"
      aria-label={t(
        `Symbolic drawing: ${isHeritage ? 'heritage house' : 'apartment block'}, ${status.label.toLowerCase()}`,
        `رسم رمزي: ${isHeritage ? 'منزل تراثي' : 'مبنى سكني'}، ${status.label}`,
      )}
    >
      <path d="M-300 281H540V340H-300Z" fill="#d9e8ef" />
      {statusId === 'demolished' ? <Collapse>{house}</Collapse> : house}
      {statusId === 'demolition' && <Crack isHeritage={isHeritage} />}
      {statusId === 'testing' && <Scanner top={top} />}
      {statusId === 'restoration' && <Scaffolding />}
      {isViolation && <ExtraFloors isHeritage={isHeritage} />}
      {statusId === 'denied' && <Padlock />}
      {statusId === 'blank' && <QuestionMark />}
    </svg>
  );
}
