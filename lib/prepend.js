export const prepend = (head) => (value) =>
  Array.isArray(value) ? [].concat(head, value) : `${head}${value}`;
