import { countBuildings } from '../data/buildings.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import { REGISTER_HASH } from '../lib/route.js';
import './Hero.css';

/** The four key figures. Each one lights up its topic on the map. */
const keyFigures = [
  { topic: allDemolitionTopic, color: '#df8080', caption: 'ordered or already demolished' },
  { topic: heritageTopic, color: '#f59e0b', caption: 'in heritage zones' },
  {
    topic: topicsById.restoration,
    color: '#57b384',
    caption: 'under reinforcement or restoration',
  },
  { topic: topicsById.evacuation, color: '#9a89cf', caption: 'evacuated, no further decision' },
];

export default function Hero({ hidden, activeTopicId, onShowTopic }) {
  return (
    <header className="hero" hidden={hidden}>
      <div className="container hero__inner">
        <div>
          <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>
          <p>
            Every drawing is one entry in the municipality's letter. Pick a topic to light it up on
            the map, click a neighbourhood to walk in, then click a building to open its file.
          </p>
        </div>

        <div className="hero__cards">
          {keyFigures.map(({ topic, color, caption }) => (
            <button
              key={topic.id}
              className="hero-card hero-card--figure"
              style={{ '--card-color': color }}
              aria-pressed={activeTopicId === topic.id}
              onClick={() => onShowTopic(topic.id)}
            >
              <b className="hero-card__number">{countBuildings(topic.matches)}</b>
              <span className="hero-card__caption">{caption}</span>
              <span className="hero-card__action">Show on the map</span>
            </button>
          ))}

          <a
            className="hero-card hero-card--register"
            style={{ '--card-color': '#1e3a5f' }}
            href={REGISTER_HASH}
          >
            <b className="hero-card__title">The full register</b>
            <span className="hero-card__text">135 entries · search, filter and read every note</span>
            <span className="hero-card__action">Open page</span>
          </a>
        </div>
      </div>
    </header>
  );
}
