import { neighbourhoodsById } from '../data/neighbourhoods.js';
import { statusesById } from '../data/statuses.js';
import { t } from '../i18n/index.js';
import { BuildingIcon } from './BuildingIcon.jsx';
import './MapBuilding.css';

const describe = ({ propertyNumber, neighbourhoodId, statusId, isHeritage }) =>
  [
    t(`Property ${propertyNumber}`, `العقار ${propertyNumber}`),
    neighbourhoodsById[neighbourhoodId].name,
    statusesById[statusId].label,
    isHeritage && t('heritage', 'تراثي'),
  ]
    .filter(Boolean)
    .join(t(', ', '، '));

function toTransform(placement, exitPlacement) {
  if (placement) {
    const { x, y, scale } = placement;
    return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
  }
  if (exitPlacement) {
    return `translate(${exitPlacement.x + 8}px, ${exitPlacement.y + 20}px) scale(0.05)`;
  }
  return undefined;
}

/**
 * One building on the stage.
 * Without a `placement` it is not part of the current view and shrinks away at `exitPlacement`.
 */
export default function MapBuilding({
  building,
  placement,
  exitPlacement,
  delay,
  isDimmed,
  isTabStop,
  onClick,
  onShowTooltip,
  onHideTooltip,
}) {
  const className = [
    'map-building',
    !placement && 'map-building--gone',
    isDimmed && 'map-building--dimmed',
  ]
    .filter(Boolean)
    .join(' ');

  const handlePointerEnter = (event) => {
    if (event.pointerType !== 'touch') onShowTooltip(building, event.currentTarget);
  };

  return (
    <button
      className={className}
      style={{
        transform: toTransform(placement, exitPlacement),
        transitionDelay: `${delay}ms`,
      }}
      data-item={building.item}
      tabIndex={isTabStop ? 0 : -1}
      aria-label={describe(building)}
      aria-hidden={!placement}
      onClick={(event) => onClick(building, event.currentTarget)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={onHideTooltip}
      onFocus={(event) => onShowTooltip(building, event.currentTarget)}
      onBlur={onHideTooltip}
    >
      <BuildingIcon statusId={building.statusId} isHeritage={building.isHeritage} />
      <span className="map-building__number">
        <bdi>{building.propertyNumber}</bdi>
      </span>
    </button>
  );
}
