import { buildings as allBuildings } from '../data/buildings.js';
import { demolitionAndRepairTopic, heritageTopic, statusTopics } from '../data/topics.js';
import { BuildingIcon, DemolitionAndRepairIcon, HeritageIcon } from './BuildingIcon.jsx';
import { t } from '../i18n/index.js';
import './TopicFilter.css';

/** The row of buttons that light up one topic at a time. Clicking the active one turns it off. */
export default function TopicFilter({ neighbourhood, activeTopicId, onToggleTopic }) {
  const buildings = neighbourhood ? neighbourhood.buildings : allBuildings;

  const renderButton = (topic, icon) => {
    const count = buildings.filter(topic.matches).length;
    return (
      <button
        key={topic.id}
        className="pill topic-button"
        aria-pressed={activeTopicId === topic.id}
        disabled={count === 0}
        onClick={() => onToggleTopic(topic.id)}
      >
        {icon}
        {topic.label} <span className="topic-button__count">{count}</span>
      </button>
    );
  };

  return (
    <div className="topic-filter" role="group" aria-label={t('Highlight a status', 'إبراز حالة')}>
      {statusTopics.map((topic) => renderButton(topic, <BuildingIcon statusId={topic.id} />))}
      {renderButton(heritageTopic, <HeritageIcon />)}
      {renderButton(demolitionAndRepairTopic, <DemolitionAndRepairIcon />)}
    </div>
  );
}
