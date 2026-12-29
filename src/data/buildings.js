import records from './buildings.json';
import notesInArabic from './notes-ar.json';
import { isArabic } from '../i18n/index.js';
import { findReportNumber, mentionsRepairPapers } from '../lib/notes.js';

/*
 * All 135 buildings, in the order the municipality's letter lists them.
 * buildings.json holds the source data. The fields added here are worked out from it.
 * `notes` stays in English, because the helpers in lib/notes.js read it.
 * `shownNotes` is the text shown on the page, from notes-ar.json on the Arabic page.
 */
export const buildings = records.map((record) => {
  const isForDemolition = record.statusId === 'demolished' || record.statusId === 'demolition';

  return {
    ...record,
    shownNotes: isArabic ? (notesInArabic[record.notes] ?? record.notes) : record.notes,
    isForDemolition,
    hasDemolitionAndRepair: isForDemolition && mentionsRepairPapers(record.notes),
    reportNumber: findReportNumber(record.notes),
  };
});

export const countBuildings = (matches) => buildings.filter(matches).length;

/** Engineering reports quoted in the notes: [{ number, count }], lowest number first. */
export const reports = [...new Set(buildings.map((building) => building.reportNumber))]
  .filter((number) => number !== null)
  .sort((a, b) => a - b)
  .map((number) => ({
    number,
    count: countBuildings((building) => building.reportNumber === number),
  }));
