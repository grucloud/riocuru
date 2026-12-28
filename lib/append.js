// An array gets the item, any other value is joined as text, like a template literal.
export const append = (tail) => (value) =>
  Array.isArray(value) ? value.concat(tail) : `${value}${tail}`;
