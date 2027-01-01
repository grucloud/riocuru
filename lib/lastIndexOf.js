// An explicit undefined starts the native array search at zero.
export const lastIndexOf = (item, fromIndex) => (value) =>
  fromIndex === undefined
    ? value.lastIndexOf(item)
    : value.lastIndexOf(item, fromIndex);
