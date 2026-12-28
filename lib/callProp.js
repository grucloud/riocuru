export const callProp =
  (key, ...args) =>
  (value) =>
    value[key](...args);
