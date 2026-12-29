import { buildings, countBuildings } from '../data/buildings.js';
import { neighbourhoods } from '../data/neighbourhoods.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import './Hero.css';

/** Key figures beside the title, counted from the data. `color` tints the strip along the top. */
const keyFigures = [
  { value: buildings.length, label: 'Total documented buildings', color: '#0c9fc1' },
  { value: neighbourhoods.length, label: 'Neighbourhoods', color: '#1e3a5f' },
  {
    value: countBuildings(heritageTopic.matches),
    label: 'Buildings in heritage zones',
    color: '#e0a030',
  },
  {
    value: countBuildings(allDemolitionTopic.matches),
    label: 'Ordered or already demolished',
    color: '#c25b5b',
  },
  {
    value: countBuildings(topicsById.restoration.matches),
    label: 'Under reinforcement or restoration',
    color: '#57b384',
  },
  {
    value: countBuildings(topicsById.evacuation.matches),
    label: 'Evacuation only, no further decision',
    color: '#9a89cf',
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>

        <dl className="hero__cards">
          {keyFigures.map(({ value, label, color }) => (
            <div key={label} className="hero-card" style={{ '--card-color': color }}>
              <dt className="hero-card__label">{label}</dt>
              <dd className="hero-card__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
