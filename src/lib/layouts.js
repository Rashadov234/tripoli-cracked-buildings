import { neighbourhoods } from '../data/neighbourhoods.js';
import { statuses, statusOrder } from '../data/statuses.js';

/*
 * Works out where every building icon goes on the stage.
 * There are three layouts:
 *   createMapLayout           clusters placed on the schematic map
 *   createStacksLayout        neighbourhoods side by side, on common ground lines
 *   createNeighbourhoodLayout one neighbourhood, grouped by status
 *
 * Each returns:
 *   height      height of the stage in px
 *   placements  Map of building item -> { x, y, scale }, top left corner of the icon
 *   order       building items in reading order (arrow keys, stagger, dialog arrows)
 *   groups      labels to draw: { id, left, top, width, ... }
 *   groundLines y position of each horizontal line
 */

/** Size of a building icon before scaling, in px. */
const ICON_WIDTH = 40;
const ICON_HEIGHT = 56;

/** The stage uses its phone layout below this width. */
const PHONE_WIDTH = 600;

/** Height of a cell in the map and stacks, relative to its width. */
const CELL_RATIO = 1.42;
/** Share of a cell's width that the icon fills in the map and stacks. */
const ICON_FILL = 0.86;

const isPhone = (stageWidth) => stageWidth < PHONE_WIDTH;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Same status together, heritage first within a status, then the letter's order. */
const sortForDisplay = (buildings) =>
  [...buildings].sort(
    (a, b) =>
      statusOrder[a.statusId] - statusOrder[b.statusId] ||
      Number(b.isHeritage) - Number(a.isHeritage) ||
      a.item - b.item,
  );

/** Piles icons up from a ground line, filling each row from the left. */
function pileUp({ buildings, left, groundY, columns, cellWidth }) {
  const scale = (cellWidth * ICON_FILL) / ICON_WIDTH;
  const cellHeight = cellWidth * CELL_RATIO;

  return sortForDisplay(buildings).map((building, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    return [
      building.item,
      {
        x: left + column * cellWidth + (cellWidth - ICON_WIDTH * scale) / 2,
        y: groundY - row * cellHeight - ICON_HEIGHT * scale,
        scale,
      },
    ];
  });
}

const toLayout = ({ height, entries, groups, groundLines = [] }) => ({
  height,
  placements: new Map(entries),
  order: entries.map(([item]) => item),
  groups,
  groundLines,
});

/* ---------- Map ---------- */

/** The part of the 0-100 map coordinates that the stage shows. */
const MAP_AREA = { left: 19, top: 13, width: 66, height: 76 };

const LABEL_GAP_X = 8;
const LABEL_GAP_Y = 10;
const PUSH_ROUNDS = 500;
/** Share of an overlap corrected per comparison. Small steps keep the result stable. */
const PUSH_STRENGTH = 0.26;

function mapLabelWidth(neighbourhood, phone) {
  if (phone) return neighbourhood.id === 'bab-al-tebbaneh' ? 112 : 92;
  return Math.max(96, neighbourhood.name.length * 8.5 + 34);
}

/** Moves two boxes away from each other along the axis where they overlap least. */
function pushApart(a, b) {
  const deltaX = b.x - a.x;
  const deltaY = b.y - a.y;
  const overlapX = (a.width + b.width) / 2 + LABEL_GAP_X - Math.abs(deltaX);
  const overlapY = (a.height + b.height) / 2 + LABEL_GAP_Y - Math.abs(deltaY);
  if (overlapX <= 0 || overlapY <= 0) return;

  if (overlapX < overlapY) {
    const shift = (deltaX < 0 ? -1 : 1) * overlapX * PUSH_STRENGTH;
    a.x -= shift;
    b.x += shift;
  } else {
    const shift = (deltaY < 0 ? -1 : 1) * overlapY * PUSH_STRENGTH;
    a.y -= shift;
    b.y += shift;
  }
}

/** Keeps a box on the stage and on its own side of the river. */
function keepInBounds(box, stageWidth, stageHeight) {
  const westBank = stageWidth * (isPhone(stageWidth) ? 0.575 : 0.555);
  const eastBank = stageWidth * 0.655;
  const minX = box.neighbourhood.isEastOfRiver ? eastBank : 0;
  const maxX = box.neighbourhood.isEastOfRiver ? stageWidth : westBank;

  box.x = clamp(box.x, minX + box.width / 2, maxX - box.width / 2);
  box.y = clamp(box.y, box.height / 2, stageHeight - box.height / 2);
}

export function createMapLayout(stageWidth) {
  const phone = isPhone(stageWidth);
  const height = phone ? 800 : 640;
  const cellWidth = phone ? 15 : 24;
  const cellHeight = cellWidth * CELL_RATIO;
  const labelHeight = phone ? 40 : 28;

  // One box per neighbourhood, holding its icons and its label. x and y are its center.
  const boxes = neighbourhoods.map((neighbourhood) => {
    const count = neighbourhood.buildings.length;
    const columns = Math.ceil(Math.sqrt(count * 1.7));
    const rows = Math.ceil(count / columns);
    return {
      neighbourhood,
      columns,
      rows,
      width: Math.max(columns * cellWidth, mapLabelWidth(neighbourhood, phone)),
      height: rows * cellHeight + labelHeight,
      x: ((neighbourhood.mapX - MAP_AREA.left) / MAP_AREA.width) * stageWidth,
      y: ((neighbourhood.mapY - MAP_AREA.top) / MAP_AREA.height) * height,
    };
  });

  for (let round = 0; round < PUSH_ROUNDS; round += 1) {
    for (const a of boxes) {
      for (const b of boxes) {
        if (a !== b) pushApart(a, b);
      }
    }
    for (const box of boxes) keepInBounds(box, stageWidth, height);
  }

  const groundOf = (box) => box.y - box.height / 2 + box.rows * cellHeight;

  return toLayout({
    height,
    entries: boxes.flatMap((box) =>
      pileUp({
        buildings: box.neighbourhood.buildings,
        left: box.x - (box.columns * cellWidth) / 2,
        groundY: groundOf(box),
        columns: box.columns,
        cellWidth,
      }),
    ),
    groups: boxes.map((box) => ({
      id: box.neighbourhood.id,
      neighbourhood: box.neighbourhood,
      left: box.x - box.width / 2,
      top: groundOf(box) + 2,
      width: box.width,
    })),
  });
}

/* ---------- Side by side ---------- */

function stacksPerRow(stageWidth) {
  if (stageWidth < 520) return 3;
  if (stageWidth < 860) return 4;
  return neighbourhoods.length;
}

export function createStacksLayout(stageWidth) {
  const phone = isPhone(stageWidth);
  const perRow = stacksPerRow(stageWidth);
  const stackWidth = stageWidth / perRow;
  const cellWidth = phone ? 22 : 28;
  const sideSpace = phone ? 6 : 10;
  const columns = clamp(Math.floor((stackWidth - sideSpace) / cellWidth), 2, 5);
  const labelHeight = 110;
  const rowGap = 14;

  const entries = [];
  const groups = [];
  const groundLines = [];
  let height = 0;

  for (let start = 0; start < neighbourhoods.length; start += perRow) {
    const row = neighbourhoods.slice(start, start + perRow);
    const tallest = Math.max(...row.map((n) => Math.ceil(n.buildings.length / columns)));
    const groundY = height + tallest * cellWidth * CELL_RATIO + 6;
    groundLines.push(groundY);

    row.forEach((neighbourhood, index) => {
      const stackLeft = index * stackWidth;
      entries.push(
        ...pileUp({
          buildings: neighbourhood.buildings,
          left: stackLeft + (stackWidth - columns * cellWidth) / 2,
          groundY,
          columns,
          cellWidth,
        }),
      );
      groups.push({
        id: neighbourhood.id,
        neighbourhood,
        left: stackLeft + 2,
        top: groundY + 4,
        width: stackWidth - 4,
      });
    });

    const isLastRow = start + perRow >= neighbourhoods.length;
    height = groundY + labelHeight + (isLastRow ? 0 : rowGap);
  }

  return toLayout({ height, entries, groups, groundLines });
}

/* ---------- One neighbourhood ---------- */

/** Icons are larger here and carry their property number. */
export function closeUpSize(stageWidth) {
  const cellWidth = isPhone(stageWidth) ? 64 : 80;
  return { cellWidth, scale: (cellWidth * 0.66) / ICON_WIDTH };
}

export function createNeighbourhoodLayout(stageWidth, neighbourhood) {
  const { cellWidth, scale } = closeUpSize(stageWidth);
  const cellHeight = ICON_HEIGHT * scale + 30;
  const maxColumns = Math.min(10, Math.floor(stageWidth / cellWidth));
  const groupGapX = isPhone(stageWidth) ? 18 : 30;
  const groupGapY = 16;
  const minGroupWidth = 150;

  const statusGroups = statuses
    .map((status) => ({
      status,
      buildings: neighbourhood.buildings.filter((b) => b.statusId === status.id),
    }))
    .filter((group) => group.buildings.length > 0)
    .sort((a, b) => b.buildings.length - a.buildings.length);

  const entries = [];
  const groups = [];
  let left = 0;
  let top = 0;
  let rowHeight = 0;

  for (const { status, buildings } of statusGroups) {
    const columns = Math.min(buildings.length, maxColumns);
    const rows = Math.ceil(buildings.length / columns);
    const width = Math.min(stageWidth, Math.max(columns * cellWidth, minGroupWidth));

    // Start a new line when the group does not fit next to the previous one.
    if (left > 0 && left + width > stageWidth) {
      left = 0;
      top += rowHeight + groupGapY;
      rowHeight = 0;
    }

    groups.push({ id: status.id, status, count: buildings.length, left, top, width });

    sortForDisplay(buildings).forEach((building, index) => {
      entries.push([
        building.item,
        {
          x: left + (index % columns) * cellWidth + (cellWidth - ICON_WIDTH * scale) / 2,
          y: top + 54 + Math.floor(index / columns) * cellHeight,
          scale,
        },
      ]);
    });

    left += width + groupGapX;
    rowHeight = Math.max(rowHeight, 50 + rows * cellHeight);
  }

  return toLayout({ height: top + rowHeight + 8, entries, groups });
}
