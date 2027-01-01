const integers = (start, end) => {
  if (!Number.isSafeInteger(end))
    throw new RangeError("Expected a safe integer");
  // Sized first: a range too long for an array throws at once
  const numbers = new Array(Math.max(0, end - start));
  for (let i = 0; i < numbers.length; i++) numbers[i] = start + i;
  return numbers;
};

export function range(start, end) {
  if (!Number.isSafeInteger(start))
    throw new RangeError("Expected a safe integer");
  return arguments.length === 1
    ? (stop) => integers(start, stop)
    : integers(start, end);
}
