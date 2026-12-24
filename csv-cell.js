// Portable CSV cells v1. Pass authorised values only. Rows and columns belong to the caller.
export function spreadsheetText(value) {
  const text = value == null ? "" : String(value);
  return /^\s*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
}

export function csvCell(value, alwaysQuote = false) {
  const text = spreadsheetText(value);
  return alwaysQuote || /[",\r\n]/.test(text)
    ? '"' + text.replaceAll('"', '""') + '"'
    : text;
}
