import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { buildings } from '../data/buildings.js';
import { useElementWidth } from '../hooks/useElementWidth.js';
import {
  closeUpSize,
  createMapLayout,
  createNeighbourhoodLayout,
  createStacksLayout,
} from '../lib/layouts.js';
import { neighbourhoodHash } from '../lib/route.js';
import BuildingTooltip from './BuildingTooltip.jsx';
import MapBuilding from './MapBuilding.jsx';
import MapLabels from './MapLabels.jsx';
import './MapStage.css';

/** Delay between one building starting to move and the next, in ms. */
const STAGGER_MS = 3.5;

const arrowSteps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const RiverBand = ({ isVisible }) => (
  <svg
    className={`river ${isVisible ? 'river--visible' : ''}`}
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M59 0C64 20 66 38 61 54C57 68 60 84 64 100"
      fill="none"
      stroke="#c9e6ee"
      strokeWidth="13"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

/**
 * The stage where all 135 buildings live. The same buttons stay on the page the whole time.
 * Changing the layout only gives them new positions, and CSS animates the move.
 */
export default function MapStage({ neighbourhood, topic, view, onOpenBuilding }) {
  const stageRef = useRef(null);
  const width = useElementWidth(stageRef);

  // Whole-city layout. In a close-up, the other buildings shrink away from these positions.
  const cityLayout = useMemo(() => {
    if (width === 0) return null;
    return view === 'map' ? createMapLayout(width) : createStacksLayout(width);
  }, [width, view]);

  const layout = useMemo(() => {
    if (width === 0 || !neighbourhood) return cityLayout;
    return createNeighbourhoodLayout(width, neighbourhood);
  }, [width, neighbourhood, cityLayout]);

  // Jump to the new positions, without animating, when only the width changed.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    stage.classList.add('map-stage--still');
    stage.getBoundingClientRect(); // Applies the new styles before transitions come back.
    stage.classList.remove('map-stage--still');
  }, [width]);

  /* ---------- Tooltip ---------- */

  // { building, anchorRect, isVisible }. The content stays while the tooltip fades out.
  const [tooltip, setTooltip] = useState(null);

  const showTooltip = (building, element) =>
    setTooltip({ building, anchorRect: element.getBoundingClientRect(), isVisible: true });
  const hideTooltip = () => setTooltip((current) => current && { ...current, isVisible: false });

  useEffect(() => {
    window.addEventListener('scroll', hideTooltip, { passive: true });
    return () => window.removeEventListener('scroll', hideTooltip);
  }, []);

  // Closing a building's file puts the focus, and so the tooltip, back on its icon.
  // Hide it when a link in that file leads somewhere else.
  useEffect(hideTooltip, [neighbourhood]);

  /* ---------- Keyboard: one tab stop, arrow keys move between buildings ---------- */

  const [arrowFocus, setArrowFocus] = useState(null); // { layout, item }
  const tabStop = arrowFocus?.layout === layout ? arrowFocus?.item : layout?.order[0];

  const handleKeyDown = (event) => {
    const step = arrowSteps[event.key];
    if (!step) return;
    event.preventDefault();

    const { order } = layout;
    const current = order.indexOf(Number(event.target.dataset.item));
    const item = order.at((current + step) % order.length);
    setArrowFocus({ layout, item });
    stageRef.current.querySelector(`[data-item="${item}"]`).focus();
  };

  /* ---------- Click: walk into the neighbourhood, then open the building ---------- */

  const isLit = (building) => !topic || topic.matches(building);

  const handleBuildingClick = (building, element) => {
    hideTooltip();
    if (!neighbourhood) {
      window.location.hash = neighbourhoodHash(building.neighbourhoodId);
      return;
    }

    // The arrows in the dialog follow the lit buildings, in the order they are drawn.
    const list = layout.order
      .map((item) => buildings[item - 1])
      .filter((other) => other === building || isLit(other));
    onOpenBuilding(building, list, element.querySelector('svg').getBoundingClientRect());
  };

  /* ---------- Render ---------- */

  const orderIndex = useMemo(
    () => new Map(layout?.order.map((item, index) => [item, index])),
    [layout],
  );

  const closeUp = closeUpSize(width);
  const stageStyle = {
    height: layout?.height,
    // Sizes of the property numbers, corrected for the scale of the icons.
    '--number-size': `${13 / closeUp.scale}px`,
    '--number-width': `${(closeUp.cellWidth - 4) / closeUp.scale}px`,
  };

  return (
    <>
      <div
        ref={stageRef}
        className={`map-stage ${neighbourhood ? 'map-stage--close-up' : ''}`}
        style={stageStyle}
      >
        <RiverBand isVisible={view === 'map' && !neighbourhood} />

        {layout && (
          <MapLabels
            // A new key replays the fade-in of the labels.
            key={[view, neighbourhood?.id, topic?.id, width].join()}
            layout={layout}
            view={view}
            topic={topic}
          />
        )}

        <div onKeyDown={handleKeyDown}>
          {buildings.map((building) => {
            const placement = layout?.placements.get(building.item);
            return (
              <MapBuilding
                key={building.item}
                building={building}
                placement={placement}
                exitPlacement={cityLayout?.placements.get(building.item)}
                delay={placement ? orderIndex.get(building.item) * STAGGER_MS : 0}
                isDimmed={Boolean(placement) && !isLit(building)}
                isTabStop={building.item === tabStop}
                onClick={handleBuildingClick}
                onShowTooltip={showTooltip}
                onHideTooltip={hideTooltip}
              />
            );
          })}
        </div>
      </div>
      <BuildingTooltip {...tooltip} />
    </>
  );
}
