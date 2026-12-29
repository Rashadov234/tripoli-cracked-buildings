import { t } from '../i18n/index.js';
import { neighbourhoodHash } from '../lib/route.js';
import './MapLabels.css';

const position = ({ left, top, width }) => ({ left, top, width });

/** Link under a neighbourhood. With a topic on, the count reads "9 of 25" ("9 من 25"). */
function NeighbourhoodLabel({ group, view, topic }) {
  const { neighbourhood } = group;
  const total = neighbourhood.buildings.length;
  const count = topic ? neighbourhood.buildings.filter(topic.matches).length : total;

  const className = ['map-label', `map-label--${view}`, count === 0 && 'map-label--no-match']
    .filter(Boolean)
    .join(' ');

  return (
    <a className={className} href={neighbourhoodHash(neighbourhood.id)} style={position(group)}>
      <b className="map-label__count">
        {count}
        {topic && <small>{t(` of ${total}`, ` من ${total}`)}</small>}
      </b>{' '}
      <span className="map-label__name">
        {view === 'map' ? neighbourhood.mapName : neighbourhood.name}
      </span>
      {view === 'stacks' && <span className="map-label__open">{t('Open', 'فتح')}</span>}
    </a>
  );
}

/** Heading above a group of buildings that share a status, inside a neighbourhood. */
const StatusLabel = ({ group }) => (
  <div className="map-label map-label--status" style={position(group)}>
    <b className="map-label__count">{group.count}</b>
    <span className="map-label__name">{group.status.label}</span>
  </div>
);

export default function MapLabels({ layout, view, topic }) {
  return (
    <div>
      {layout.groundLines.map((top) => (
        <div key={top} className="ground-line" style={{ top }} />
      ))}
      {layout.groups.map((group) =>
        group.status ? (
          <StatusLabel key={group.id} group={group} />
        ) : (
          <NeighbourhoodLabel key={group.id} group={group} view={view} topic={topic} />
        ),
      )}
    </div>
  );
}
