import { useState } from 'react';
import MapHeading from './MapHeading.jsx';
import MapStage from './MapStage.jsx';
import TopicFilter from './TopicFilter.jsx';
import './MapSection.css';

const HERITAGE_NOTE = 'Heritage buildings are drawn with a pitched roof and arches.';
const footnotes = {
  map: `Schematic map, not a survey. The light blue band is the Abu Ali river. ${HERITAGE_NOTE}`,
  stacks: HERITAGE_NOTE,
};

/**
 * The interactive map: heading, topic buttons and the stage with all buildings.
 * With a `neighbourhood` it shows only that neighbourhood, close up.
 */
export default function MapSection({
  ref,
  hidden,
  neighbourhood,
  topic,
  onToggleTopic,
  onOpenBuilding,
}) {
  // 'map' or 'stacks' ("Side by side").
  const [view, setView] = useState('map');

  return (
    <section className="container map-section" ref={ref} hidden={hidden}>
      <MapHeading
        neighbourhood={neighbourhood}
        topic={topic}
        view={view}
        onChangeView={setView}
      />
      <TopicFilter
        neighbourhood={neighbourhood}
        activeTopicId={topic?.id}
        onToggleTopic={onToggleTopic}
      />
      <div className="panel">
        <MapStage
          neighbourhood={neighbourhood}
          topic={topic}
          view={view}
          onOpenBuilding={onOpenBuilding}
        />
      </div>
      {!neighbourhood && <p className="map-section__footnote">{footnotes[view]}</p>}
    </section>
  );
}
