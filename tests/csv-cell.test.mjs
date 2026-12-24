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
