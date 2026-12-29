/*
 * Helpers that read the free-text notes of a building.
 * What they find is our reading of the letter, not an official category.
 */

const REPAIR_PAPERS =
  /permit (application )?No\.|Application in process stating restoration|Reinforced with support/;

/** True if the notes mention a repair permit, an application or funded reinforcement. */
export const mentionsRepairPapers = (notes) => REPAIR_PAPERS.test(notes);

/** The engineering report quoted in the notes, e.g. "(Report 3)" gives 3. Null if none. */
export function findReportNumber(notes) {
  const match = notes.match(/\(Report (\d+)\)/);
  return match ? Number(match[1]) : null;
}

/** Splits notes into sentences, without breaking on "Eng.", "No.", "Co." or "ref.". */
export const splitIntoSentences = (notes) =>
  notes
    .split(/(?<!\b(?:Eng|No|Co|ref))\.\s+(?=[A-Z])/)
    .map((sentence) => sentence.replace(/\.$/, ''));
