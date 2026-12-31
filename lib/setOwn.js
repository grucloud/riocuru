// Object.defineProperty is slow, and only needed for a name which the target already has or
// inherits: assigning __proto__ would change the prototype.
export const setOwn = (target, key, value) => {
  if (key in target)
    Object.defineProperty(target, key, {
      value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  else target[key] = value;
};
