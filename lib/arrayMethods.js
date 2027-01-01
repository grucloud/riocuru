// Array methods as stages. at, indexOf and slice accept strings too.
export const at = (index) => (value) => value.at(index);
export const indexOf = (item, fromIndex) => (value) =>
  value.indexOf(item, fromIndex);
export const join = (separator) => (value) => value.join(separator);
// reverse and sort return a copy, unlike the methods with these names
export const reverse = (items) => items.toReversed();
export const slice = (start, end) => (value) => value.slice(start, end);
export const sort = (compare) => (items) => items.toSorted(compare);
