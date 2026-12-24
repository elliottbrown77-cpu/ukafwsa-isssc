import { fieldMatcher } from "../field-search.js";
import { workbookBuffer } from "../reports.js";
import ExcelJS from "exceljs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { csvCell, spreadsheetText } from "../csv-cell.js";
import { toCSV, safeCell } from "../reports.js";

test("CSV cells preserve text and protect spreadsheet prefixes", () => {
  for (const value of ["=1", " +1", "\uFEFF-1", "  @value", "\ttext", "\rline", "\nline"]) {
    assert.equal(spreadsheetText(value), "'" + value);
  }
  assert.equal(csvCell(null), "");
  assert.equal(csvCell(0), "0");
  assert.equal(csvCell('A, "B"\r\nC'), '"A, ""B""\r\nC"');
  assert.equal(csvCell("Renée", true), '"Renée"');
  assert.equal(csvCell("O'Neil"), "O'Neil");
});

test("ISSSC exports only selected fields in order and keeps its byte format", () => {
  const rows = [{ name: 'A, "B"', bus: " +1", excluded: "private" }];
  assert.equal(toCSV(rows, ["bus", "name"]), '\uFEFF"Bus","Name"\r\n"\' +1","A, ""B"""');
  assert.equal(toCSV([], ["first_name"]), '\uFEFF"First name"');
  assert.equal(safeCell({ id: 1 }), '{"id":1}');
});

test("search matches explicit fields, including zero and accented names", () => {
  assert.ok(fieldMatcher("  MÉR ")([null, "Méribel"]));
  assert.ok(fieldMatcher("0")([0]));
  assert.ok(fieldMatcher("  ")([]));
  assert.ok(!fieldMatcher("two words")(["two", "words"]));
  assert.ok(!fieldMatcher(".*")(["literal"]));
});

test("reject invalid numbers without confusing zero with a missing value", () => {
  for (const value of [NaN, Infinity, -Infinity]) assert.throws(() => csvCell(value), /non-finite/);
  assert.equal(csvCell(0), "0");
});

test("Excel round trip preserves selected order, numeric cells and safe text", async () => {
  const data = await workbookBuffer(ExcelJS, [
    {name:"Arrivals", columns:["bus","first_name"], rows:[{bus:-2, first_name:" =1", secret:"private"}]},
    {name:"Departures", columns:["bus"], rows:[]},
  ]);
  const book = new ExcelJS.Workbook();
  await book.xlsx.load(data);
  const sheet = book.getWorksheet("Arrivals");
  assert.deepEqual(sheet.getRow(1).values.slice(1), ["Bus","First name"]);
  assert.deepEqual(sheet.getRow(2).values.slice(1), [-2,"' =1"]);
  assert.equal(book.getWorksheet("Departures").rowCount, 1);
  assert.equal(sheet.views[0].ySplit, 1);
  assert.equal(sheet.autoFilter, "A1:B2");
});

test("reject ambiguous sheets and non-finite workbook values", async () => {
  const sheet = {name:"Bus", columns:["bus"], rows:[]};
  await assert.rejects(workbookBuffer(ExcelJS, [sheet,sheet]), /duplicate/);
  await assert.rejects(workbookBuffer(ExcelJS, [{...sheet, columns:["bus","bus"]}]), /columns/);
  await assert.rejects(workbookBuffer(ExcelJS, [{...sheet, rows:[{bus:Infinity}]}]), /non-finite/);
});
