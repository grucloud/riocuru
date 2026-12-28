export function filterAsync(xs, test, i, keep, out, invert = false) {
  const flags = new Array(Math.max(1, xs.length - i));
  flags[0] = keep;
  try {
    for (let j = i + 1; j < xs.length; j++) flags[j - i] = test(xs[j], j, xs);
  } catch (error) {
    Promise.allSettled(flags);
    throw error;
  }
  return Promise.all(flags).then((results) => {
    for (let j = 0; j < results.length; j++)
      if (Boolean(results[j]) !== invert && i + j in xs) out.push(xs[i + j]);
    return out;
  });
}
