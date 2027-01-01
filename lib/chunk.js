export const chunk = (size) => {
  if (!Number.isSafeInteger(size) || size < 1)
    throw new RangeError("Expected a positive integer chunk size");
  return (items) => {
    if (!Array.isArray(items) && typeof items !== "string")
      throw new TypeError("Expected an array or string");
    const chunks = [];
    for (let start = 0; start < items.length; start += size)
      chunks.push(items.slice(start, start + size));
    return chunks;
  };
};
