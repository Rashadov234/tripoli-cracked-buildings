import { useLayoutEffect, useRef } from 'react';
import { neighbourhoodsById } from '../data/neighbourhoods.js';
import { statusesById } from '../data/statuses.js';
import { t } from '../i18n/index.js';
import './BuildingTooltip.css';

const GAP = 8;

/** Small label above a building, or below it when there is no room above. */
export default function BuildingTooltip({ building, anchorRect, isVisible = false }) {
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    if (!anchorRect) return;
    const tooltip = tooltipRef.current;
    const { offsetWidth, offsetHeight } = tooltip;

    const centered = anchorRect.x + anchorRect.width / 2 - offsetWidth / 2;
    const maxLeft = window.innerWidth - offsetWidth - GAP;
    const above = anchorRect.y - offsetHeight - GAP;

    tooltip.style.left = `${Math.max(GAP, Math.min(maxLeft, centered))}px`;
    tooltip.style.top = `${above < 4 ? anchorRect.bottom + GAP : above}px`;
  }, [building, anchorRect]);

  return (
    <div
      ref={tooltipRef}
      className={`building-tooltip ${isVisible ? 'building-tooltip--visible' : ''}`}
      role="presentation"
    >
      {building && (
        <>
          <b>
            {t('Property', 'العقار')} <bdi>{building.propertyNumber}</bdi>
          </b>
          <br />
          {neighbourhoodsById[building.neighbourhoodId].name} ·{' '}
          {statusesById[building.statusId].label}
          {building.isHeritage && t(' · heritage', ' · تراثي')}
        </>
      )}
    </div>
  );
}
