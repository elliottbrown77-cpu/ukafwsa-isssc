// Callers supply authorised sheets and their local text and label formatters.
export async function buildWorkbook(ExcelJS, sheets, { creator, label, safeCell }) {
  if (!Array.isArray(sheets) || !sheets.length) throw new Error("No sheets to export.");
  const book = new ExcelJS.Workbook();
  book.creator = creator;
  const names = new Set();
  for (const { name, rows, columns } of sheets) {
    const title = typeof name === 'string' ? name.trim().slice(0, 31) : '';
    if (!title || names.has(title.toLowerCase())) throw new Error("Missing or duplicate worksheet title.");
    names.add(title.toLowerCase());
    if (!Array.isArray(columns) || columns.some(key => typeof key !== 'string' || !key.trim())
        || new Set(columns).size !== columns.length) throw new Error("Invalid worksheet columns.");
    if (!Array.isArray(rows) || (rows.length && !columns.length)) throw new Error("Invalid worksheet data.");
    const sheet = book.addWorksheet(title);
    if (!columns.length) continue;
    sheet.columns = columns.map(key => ({ header: safeCell(label(key)), width: 24 }));
    for (const row of rows) {
      sheet.addRow(columns.map(key => {
        const value = Object.hasOwn(row, key) ? row[key] : null;
        return typeof value === "number" && Number.isFinite(value) ? value : safeCell(value);
      }));
    }
    sheet.views = [{ state: 'frozen', ySplit: 1 }];
    sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: rows.length + 1, column: columns.length } };
    sheet.getRow(1).font = { bold: true };
  }
  return book.xlsx.writeBuffer();
}
