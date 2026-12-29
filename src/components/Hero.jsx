import { buildings, countBuildings } from '../data/buildings.js';
import { neighbourhoods } from '../data/neighbourhoods.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import { MAP_HASH, REGISTER_HASH } from '../lib/route.js';
import './Hero.css';

/**
 * Key figures beside the title, counted from the data. Each card leads somewhere:
 * `href` jumps to a part of the page, `topicId` lights that topic up on the map.
 */
const keyFigures = [
  { value: buildings.length, label: 'Total documented buildings', href: REGISTER_HASH },
  { value: neighbourhoods.length, label: 'Neighbourhoods', href: MAP_HASH },
  {
    value: countBuildings(heritageTopic.matches),
    label: 'Buildings in heritage zones',
    topicId: heritageTopic.id,
  },
  {
    value: countBuildings(allDemolitionTopic.matches),
    label: 'Ordered or already demolished',
    topicId: allDemolitionTopic.id,
    isLead: true,
  },
  {
    value: countBuildings(topicsById.restoration.matches),
    label: 'Under reinforcement or restoration',
    topicId: 'restoration',
  },
  {
    value: countBuildings(topicsById.evacuation.matches),
    label: 'Evacuation only, no further decision',
    topicId: 'evacuation',
  },
];

function FigureCard({ value, label, href, topicId, isLead, activeTopicId, onShowTopic, onGoTo }) {
  const content = (
    <>
      <span className="hero-card__value">{value}</span>
      <span className="hero-card__label">{label}</span>
      <span className="hero-card__arrow" aria-hidden="true">
        →
      </span>
    </>
  );
  const className = `hero-card${isLead ? ' hero-card--lead' : ''}`;

  if (href) {
    return (
      <a
        className={className}
        href={href}
        onClick={(event) => {
          event.preventDefault();
          onGoTo(href);
        }}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      className={className}
      aria-pressed={activeTopicId === topicId}
      onClick={() => onShowTopic(topicId)}
    >
      {content}
    </button>
  );
}

export default function Hero({ activeTopicId, onShowTopic, onGoTo }) {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>

        <nav className="hero__cards" aria-label="Key figures">
          {keyFigures.map((figure) => (
            <FigureCard
              key={figure.label}
              {...figure}
              activeTopicId={activeTopicId}
              onShowTopic={onShowTopic}
              onGoTo={onGoTo}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
