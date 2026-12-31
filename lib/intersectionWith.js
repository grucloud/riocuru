import { findMatch } from "./findMatch.js";
import { operator } from "./operator.js";
import { reduce } from "./reduce.js";

// Each candidate must match every other input and miss the result.
// When the result is a prefix of the second array, the first search
// has already compared against the previous representatives.
function include(state, item, stage, index) {
  const { compare, rest, result } = state;
  for (; stage <= rest.length; stage++) {
    const duplicates = stage === rest.length;
    if (duplicates && state.shared) {
      state.shared = Object.is(item, rest[0][result.length]);
      result.push(item);
      break;
    }
    if (index === undefined)
      index = findMatch(compare, duplicates ? result : rest[stage], item);
    if (typeof index !== "number")
      return resumeInclude(state, item, stage, index);
    if (duplicates) {
      if (index < 0) result.push(item);
      break;
    }
    if (index < 0 || (!stage && state.shared && index < result.length)) break;
    index = undefined;
  }
  return result;
}

async function resumeInclude(state, item, stage, index) {
  return include(state, item, stage, await index);
}

export const intersectionWith = /* @__PURE__ */ operator(
  (compare) =>
    ([first, ...rest]) => {
      const state = { compare, rest, result: [], shared: rest.length > 0 };
      return reduce(
        (result, item) => include(state, item, 0),
        state.result
      )(first);
    }
);
