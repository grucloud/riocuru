// The index of the first row which matches the item, or -1. A promise when a comparison gives one.
export function findMatch(compare, rows, item) {
  for (let i = 0; i < rows.length; i++) {
    const match = compare(item, rows[i]);
    if (match) {
      if (typeof match.then !== "function") return i;
      return resume(match, compare, rows, item, i);
    }
  }
  return -1;
}

// One async function for all the next rows: a nested one for each promise is slower
async function resume(match, compare, rows, item, i) {
  if (await match) return i;
  while (++i < rows.length) {
    match = compare(item, rows[i]);
    if (typeof match?.then === "function") match = await match;
    if (match) return i;
  }
  return -1;
}
