// The stages of each lazy iterator. They come from lazy or lazyAsync, not from the operators:
// a bundle with map alone has no lazy code.
const stages = /* @__PURE__ */ new WeakMap();

export const withStages = (iterator, ownStages) => {
  stages.set(iterator, ownStages);
  return iterator;
};

export const stagesOf = (source) => stages.get(source);
