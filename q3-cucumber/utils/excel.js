import XLSX from 'xlsx';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workbookPath = path.resolve(__dirname, '../test-data/test-data.xlsx');

export function readTestData(rowNumber = 1) {
  const workbook = XLSX.readFile(workbookPath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet);
  if (!rows[rowNumber - 1]) throw new Error(`No Excel row ${rowNumber} found.`);
  return rows[rowNumber - 1];
}
