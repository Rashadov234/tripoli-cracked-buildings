import { buildings, countBuildings } from '../data/buildings.js';
import { neighbourhoods } from '../data/neighbourhoods.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import './Hero.css';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const icons = {
  buildings: (
    <svg {...iconProps}>
      <rect x="4" y="3.5" width="10" height="17" rx="1.5" />
      <path d="M14 9h5a1 1 0 0 1 1 1v10.5M3 20.5h18M7.5 7.5h3M7.5 11.5h3M7.5 15.5h3" />
    </svg>
  ),
  neighbourhoods: (
    <svg {...iconProps}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  ),
  heritage: (
    <svg {...iconProps}>
      <path d="M3.5 9.5 12 4l8.5 5.5M5 20.5h14M6.5 20.5v-8M17.5 20.5v-8" />
      <path d="M9.5 20.5V16a2.5 2.5 0 0 1 5 0v4.5" />
    </svg>
  ),
  demolition: (
    <svg {...iconProps}>
      <path d="M4 20.5h16M6 20.5V11l4-2v11.5M10 13l4-1.5v9" />
      <path d="m15.5 4.5 4 4M19.5 4.5l-4 4" />
    </svg>
  ),
  restoration: (
    <svg {...iconProps}>
      <path d="M4 20.5V4M20 20.5V4M4 9h16M4 15h16M4 9l16 6M4 15 20 9" />
    </svg>
  ),
  evacuation: (
    <svg {...iconProps}>
      <path d="M13 3.5H6.5v17H13M13 3.5l5 1.5v14l-5 1.5zM15.5 12h.01" />
    </svg>
  ),
};

/** Key figures beside the title, counted from the data. `isLead` gets the accent colour. */
const keyFigures = [
  { value: buildings.length, label: 'Total documented buildings', icon: icons.buildings },
  { value: neighbourhoods.length, label: 'Neighbourhoods', icon: icons.neighbourhoods },
  {
    value: countBuildings(heritageTopic.matches),
    label: 'Buildings in heritage zones',
    icon: icons.heritage,
  },
  {
    value: countBuildings(allDemolitionTopic.matches),
    label: 'Ordered or already demolished',
    icon: icons.demolition,
    isLead: true,
  },
  {
    value: countBuildings(topicsById.restoration.matches),
    label: 'Under reinforcement or restoration',
    icon: icons.restoration,
  },
  {
    value: countBuildings(topicsById.evacuation.matches),
    label: 'Evacuation only, no further decision',
    icon: icons.evacuation,
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>

        <dl className="hero__cards">
          {keyFigures.map(({ value, label, icon, isLead }) => (
            <div key={label} className={`hero-card${isLead ? ' hero-card--lead' : ''}`}>
              <span className="hero-card__icon">{icon}</span>
              <dt className="hero-card__label">{label}</dt>
              <dd className="hero-card__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
