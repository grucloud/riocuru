// Observe earlier rejections even if a later invocation throws synchronously.
export function parallel(items, fn) {
  const out = new Array(items.length);
  let hasPromise = false;
  try {
    for (let i = 0; i < items.length; i++) {
      const result = fn(items[i], i, items);
      out[i] = result;
      hasPromise ||= typeof result?.then === "function";
    }
  } catch (error) {
    Promise.allSettled(out);
    throw error;
  }
  return hasPromise ? Promise.all(out) : out;
}
