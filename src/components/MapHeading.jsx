import { neighbourhoods } from '../data/neighbourhoods.js';
import { overviewText } from '../data/topics.js';
import { MAP_HASH } from '../lib/route.js';
import './MapHeading.css';

const views = [
  { id: 'map', label: 'Full Map' },
  { id: 'stacks', label: 'By Neighbourhood' },
];

/** For example "Al-Sweiqa has 9, Al-Mahatra has 4, and 6 other neighbourhoods have the rest." */
function describeSpread(topic) {
  const [first, second, ...others] = neighbourhoods
    .map(({ name, buildings }) => ({ name, count: buildings.filter(topic.matches).length }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);

  if (!second) return `In ${first.name}.`;

  const leaders = `${first.name} has ${first.count}, ${second.name} has ${second.count}`;
  if (others.length === 0) return `${leaders}.`;
  if (others.length === 1) return `${leaders}, and 1 other neighbourhood has the rest.`;
  return `${leaders}, and ${others.length} other neighbourhoods have the rest.`;
}

function describeNeighbourhood({ buildings }) {
  const count = (matches) => buildings.filter(matches).length;
  const forDemolition = count((building) => building.isForDemolition);
  const blank = count((building) => building.statusId === 'blank');
  const heritage = count((building) => building.isHeritage);

  return [
    `${forDemolition} ordered or already demolished, ${blank} with blank notes.`,
    heritage > 0 ? `${heritage} in a heritage zone.` : 'None in a heritage zone.',
    'Click any building to open its file.',
  ].join(' ');
}

function NeighbourhoodHeading({ neighbourhood }) {
  const count = neighbourhood.buildings.length;
  return (
    <div className="slide-in">
      <a className="back-link map-heading__back" href={MAP_HASH}>
        ← Back to the map
      </a>
      <h2 className="section-title">
        {`${neighbourhood.name}: ${count} ${count === 1 ? 'building' : 'buildings'}`}
      </h2>
      <p className="section-intro">{describeNeighbourhood(neighbourhood)}</p>
    </div>
  );
}

function OverviewHeading({ topic, view, onChangeView }) {
  const title = topic ? topic.title : overviewText[view].title;
  const intro = topic
    ? [topic.detail, describeSpread(topic)].filter(Boolean).join(' ')
    : overviewText[view].intro;

  // The keys replay the slide-in animation whenever the text changes.
  // The buttons are kept when the view changes, so the clicked one keeps the focus.
  const topicKey = topic?.id ?? 'no-topic';

  return (
    <>
      <div key={`text-${view}-${topicKey}`} className="slide-in">
        <h2 className="section-title">{title}</h2>
        <p className="section-intro">{intro}</p>
      </div>
      <div key={`views-${topicKey}`} className="map-heading__views slide-in">
        {views.map(({ id, label }) => (
          <button
            key={id}
            className="pill"
            aria-pressed={view === id}
            onClick={() => onChangeView(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}

export default function MapHeading({ neighbourhood, topic, view, onChangeView }) {
  return (
    <div aria-live="polite">
      {neighbourhood ? (
        <NeighbourhoodHeading key={neighbourhood.id} neighbourhood={neighbourhood} />
      ) : (
        <OverviewHeading topic={topic} view={view} onChangeView={onChangeView} />
      )}
    </div>
  );
}
