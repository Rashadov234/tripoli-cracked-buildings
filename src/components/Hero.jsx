import { buildings, countBuildings } from '../data/buildings.js';
import { neighbourhoods } from '../data/neighbourhoods.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import './Hero.css';

/** Key figures under the title, counted from the data. `isLead` gets the accent colour. */
const keyFigures = [
  { value: buildings.length, label: 'Total documented buildings' },
  { value: neighbourhoods.length, label: 'Neighbourhoods' },
  { value: countBuildings(heritageTopic.matches), label: 'Buildings in heritage zones' },
  {
    value: countBuildings(allDemolitionTopic.matches),
    label: 'Ordered or already demolished',
    isLead: true,
  },
  {
    value: countBuildings(topicsById.restoration.matches),
    label: 'Under reinforcement or restoration',
  },
  {
    value: countBuildings(topicsById.evacuation.matches),
    label: 'Evacuation only, no further decision',
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>

        <dl className="hero__figures">
          {keyFigures.map(({ value, label, isLead }) => (
            <div key={label} className={`hero-figure${isLead ? ' hero-figure--lead' : ''}`}>
              <dt className="hero-figure__label">{label}</dt>
              <dd className="hero-figure__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
