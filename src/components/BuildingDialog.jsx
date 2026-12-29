import { useLayoutEffect, useRef } from 'react';
import { buildings as allBuildings, countBuildings } from '../data/buildings.js';
import { neighbourhoodsById } from '../data/neighbourhoods.js';
import { statusesById } from '../data/statuses.js';
import { prefersReducedMotion } from '../lib/motion.js';
import { splitIntoSentences } from '../lib/notes.js';
import { neighbourhoodHash } from '../lib/route.js';
import BuildingDrawing from './BuildingDrawing.jsx';
import './BuildingDialog.css';

/** Grows the drawing out of the small icon that was clicked. */
function growFrom(originRect, drawing, figure) {
  const target = drawing.getBoundingClientRect();
  const moveX = originRect.x + originRect.width / 2 - target.x - target.width / 2;
  const moveY = originRect.y + originRect.height / 2 - target.y - target.height / 2;
  const scale = originRect.height / target.height;

  // The drawing starts outside its frame, so the frame must not clip it on the way in.
  figure.style.overflow = 'visible';
  const animation = drawing.animate(
    [
      { transform: `translate(${moveX}px, ${moveY}px) scale(${scale})`, opacity: 0.3 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  );
  animation.onfinish = () => {
    figure.style.overflow = '';
  };
}

/** Slides the drawing in from the side the reader is heading to. */
function slideFrom(direction, drawing) {
  drawing.animate(
    [
      { transform: `translateX(${direction * 60}px)`, opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 380, easing: 'ease-out' },
  );
}

function Facts({ building, neighbourhood, status }) {
  return (
    <div className="slide-in">
      <h2 id="building-dialog-title">
        Property <bdi>{building.propertyNumber}</bdi>
      </h2>
      <div className="building-dialog__badges">
        <span
          className="badge"
          // "22" adds transparency to the status color.
          style={{ background: `${status.color}22`, color: 'var(--navy)' }}
        >
          {status.label}
        </span>
        {building.isHeritage && <span className="badge">Heritage zone (P1)</span>}
      </div>
      <dl>
        <div>
          <dt>Neighbourhood</dt>
          <dd>{neighbourhood.name}</dd>
        </div>
        <div>
          <dt>Heritage zone</dt>
          <dd>{building.isHeritage ? 'Yes (P1)' : 'No'}</dd>
        </div>
        <div>
          <dt>In the letter</dt>
          <dd>{`Item ${building.item} of ${allBuildings.length}`}</dd>
        </div>
      </dl>
    </div>
  );
}

function Notes({ notes }) {
  if (!notes) {
    return (
      <div className="building-dialog__blank-notes">
        <span>The notes for this building are blank</span>
      </div>
    );
  }
  return splitIntoSentences(notes).map((sentence, index) => (
    <div
      key={sentence}
      className="building-dialog__note slide-in"
      style={{ animationDelay: `${0.15 + index * 0.14}s` }}
    >
      {sentence}
    </div>
  ));
}

/**
 * The file of one building, in a dialog.
 * The arrows, on screen or on the keyboard, step through `buildings`.
 */
export default function BuildingDialog({
  building,
  buildings,
  entrance,
  onStep,
  onShowTopic,
  onClose,
}) {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const figureRef = useRef(null);
  const drawingRef = useRef(null);

  const neighbourhood = neighbourhoodsById[building.neighbourhoodId];
  const status = statusesById[building.statusId];
  const statusCount = countBuildings((other) => other.statusId === status.id);

  // Must stay above the next effect: the drawing can only be measured once the dialog is open.
  useLayoutEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  useLayoutEffect(() => {
    contentRef.current.scrollTop = 0;
    if (prefersReducedMotion()) return;

    if (entrance.type === 'grow') {
      growFrom(entrance.originRect, drawingRef.current, figureRef.current);
    } else {
      slideFrom(entrance.direction, drawingRef.current);
    }
  }, [entrance]);

  // Closing the element fires its "close" event, which calls onClose. Escape does the same.
  const close = () => dialogRef.current.close();

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) close();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') onStep(1);
    if (event.key === 'ArrowLeft') onStep(-1);
  };

  const showNeighbourhood = () => {
    close();
    window.location.hash = neighbourhoodHash(neighbourhood.id);
  };

  const showStatus = () => {
    close();
    onShowTopic(status.id);
  };

  return (
    <dialog
      ref={dialogRef}
      className="building-dialog"
      aria-labelledby="building-dialog-title"
      onClose={onClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <div className="building-dialog__bar">
        <p>{`${buildings.indexOf(building) + 1} of ${buildings.length}`}</p>
        <button aria-label="Previous building" onClick={() => onStep(-1)}>
          ←
        </button>
        <button aria-label="Next building" onClick={() => onStep(1)}>
          →
        </button>
        <button aria-label="Close" onClick={close}>
          ✕
        </button>
      </div>

      {/* The keys replay the animations for each building. */}
      <div className="building-dialog__content" ref={contentRef}>
        <div className="building-dialog__figure" ref={figureRef}>
          <BuildingDrawing
            key={building.item}
            ref={drawingRef}
            statusId={building.statusId}
            isHeritage={building.isHeritage}
          />
        </div>

        <div className="building-dialog__info" key={building.item}>
          <Facts building={building} neighbourhood={neighbourhood} status={status} />

          <h3>What the letter says</h3>
          <Notes notes={building.notes} />

          <div className="building-dialog__links">
            <button className="pill" onClick={showNeighbourhood}>
              {`All ${neighbourhood.buildings.length} in ${neighbourhood.name}`}
            </button>
            <button className="pill" onClick={showStatus}>
              {`All ${statusCount}: ${status.label.toLowerCase()}`}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
