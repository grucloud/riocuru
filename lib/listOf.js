// What concat adds for this value, as a list. V8 only copies arrays fast: one other argument makes
// concat six times slower. Array.of, as [item] would be slow with an array of decimals.
export const listOf = (item) =>
  Array.isArray(item) || item?.[Symbol.isConcatSpreadable]
    ? item
    : Array.of(item);
