import { isPlainObject } from "./isPlainObject.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { parallel } from "./parallel.js";

const container = (value) => Array.isArray(value) || isPlainObject(value);

export const deepOperator = (apply) =>
  operator((fn) => (input) => {
    const copies = new WeakMap();
    const leaves = [];

    // Build the graph in key order before any asynchronous results settle.
    const copy = (source) => {
      if (copies.has(source)) return copies.get(source);
      const array = Array.isArray(source);
      const target = array
        ? new Array(source.length)
        : Object.create(Object.getPrototypeOf(source));
      copies.set(source, target);
      for (const key of Object.keys(source)) {
        const value = source[key];
        const nested = container(value);
        Object.defineProperty(target, key, {
          value: nested ? copy(value) : value,
          enumerable: true,
          configurable: true,
          writable: true,
        });
        if (!array && !nested) leaves.push({ value, key, source, target });
      }
      return target;
    };

    if (!container(input)) return input;
    const result = copy(input);
    const results = parallel(leaves, ({ value, key, source }) =>
      fn(value, key, source)
    );
    return next(results, (values) => {
      for (let i = 0; i < leaves.length; i++) {
        apply(leaves[i].target, leaves[i].key, values[i]);
      }
      return result;
    });
  });
