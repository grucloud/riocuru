// One level, like Array.prototype.flat: an array item is spread, any other item, a string, an object or a set, is kept.
export function flattenArray(items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const part = items[i];
    if (Array.isArray(part))
      for (let j = 0; j < part.length; j++) out.push(part[j]);
    else out.push(part);
  }
  return out;
}
