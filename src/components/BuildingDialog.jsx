import { useLayoutEffect, useRef } from 'react';
import { buildings as allBuildings, countBuildings } from '../data/buildings.js';
import { neighbourhoodsById } from '../data/neighbourhoods.js';
import { statusesById } from '../data/statuses.js';
import { isArabic, t } from '../i18n/index.js';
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

/** Slides the drawing in from the side the reader is heading to. Arabic reads the other way. */
function slideFrom(direction, drawing) {
  const side = isArabic ? -direction : direction;
  drawing.animate(
    [
      { transform: `translateX(${side * 60}px)`, opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 380, easing: 'ease-out' },
  );
}

function Facts({ building, neighbourhood, status }) {
  return (
    <div className="slide-in">
      <h2 id="building-dialog-title">
        {t('Property', 'العقار')} <bdi>{building.propertyNumber}</bdi>
      </h2>
      <div className="building-dialog__badges">
        <span
          className="badge"
          // "22" adds transparency to the status color.
          style={{ background: `${status.color}22`, color: 'var(--navy)' }}
        >
          {status.label}
        </span>
        {building.isHeritage && (
          <span className="badge">{t('Heritage zone (P1)', 'منطقة تراثية (P1)')}</span>
        )}
      </div>
      <dl>
        <div>
          <dt>{t('Neighbourhood', 'الحي')}</dt>
          <dd>{neighbourhood.name}</dd>
        </div>
        <div>
          <dt>{t('Heritage zone', 'منطقة تراثية')}</dt>
          <dd>{building.isHeritage ? t('Yes (P1)', 'نعم (P1)') : t('No', 'لا')}</dd>
        </div>
        <div>
          <dt>{t('In the letter', 'في الكتاب')}</dt>
          <dd>
            {t(
              `Item ${building.item} of ${allBuildings.length}`,
              `البند ${building.item} من ${allBuildings.length}`,
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function Notes({ notes }) {
  if (!notes) {
    return (
      <div className="building-dialog__blank-notes">
        <span>
          {t('The notes for this building are blank', 'خانة الملاحظات لهذا المبنى فارغة')}
        </span>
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

  // "Next" points the way the text reads: right in English, left in Arabic.
  const nextKey = isArabic ? 'ArrowLeft' : 'ArrowRight';
  const previousKey = isArabic ? 'ArrowRight' : 'ArrowLeft';

  const handleKeyDown = (event) => {
    if (event.key === nextKey) onStep(1);
    if (event.key === previousKey) onStep(-1);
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
        <p>
          {t(
            `${buildings.indexOf(building) + 1} of ${buildings.length}`,
            `${buildings.indexOf(building) + 1} من ${buildings.length}`,
          )}
        </p>
        <button aria-label={t('Previous building', 'المبنى السابق')} onClick={() => onStep(-1)}>
          {isArabic ? '→' : '←'}
        </button>
        <button aria-label={t('Next building', 'المبنى التالي')} onClick={() => onStep(1)}>
          {isArabic ? '←' : '→'}
        </button>
        <button aria-label={t('Close', 'إغلاق')} onClick={close}>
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

          <h3>{t('What the letter says', 'ما يقوله الكتاب')}</h3>
          <Notes notes={building.shownNotes} />

          <div className="building-dialog__links">
            <button className="pill" onClick={showNeighbourhood}>
              {t(
                `All ${neighbourhood.buildings.length} in ${neighbourhood.name}`,
                `كل المباني في ${neighbourhood.name} (${neighbourhood.buildings.length})`,
              )}
            </button>
            <button className="pill" onClick={showStatus}>
              {t(
                `All ${statusCount}: ${status.label.toLowerCase()}`,
                `كل المباني: ${status.label} (${statusCount})`,
              )}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
