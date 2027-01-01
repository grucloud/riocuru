export const expectArray = (items) => {
  if (!Array.isArray(items)) throw new TypeError("Expected an array");
  return items;
};
