// Pass only fields the caller has chosen to expose to search.
export function fieldMatcher(query) {
  const term = query.trim().toLowerCase();
  return fields => !term || fields.some(value =>
    value != null && String(value).toLowerCase().includes(term)
  );
}
