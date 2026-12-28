import { transducerFilter } from "./transducerFilter.js";
import { transducerFlatMap } from "./transducerFlatMap.js";
import { transducerForEach } from "./transducerForEach.js";
import { transducerMap } from "./transducerMap.js";
import { transducerPassthrough } from "./transducerPassthrough.js";
import { transducerTryCatch } from "./transducerTryCatch.js";

// A transducer takes a reducer, (accumulator, item, key, collection) => accumulator,
// and returns another one. They compose with compose: the first transducer sees each item first.
export const Transducer = {
  map: transducerMap,
  filter: transducerFilter,
  flatMap: transducerFlatMap,
  forEach: transducerForEach,
  passthrough: transducerPassthrough,
  tryCatch: transducerTryCatch,
};
