import { isPlainObject } from "./isPlainObject.js";
import { next } from "./next.js";
import { operator } from "./operator.js";
import { parallel } from "./parallel.js";
import { setOwn } from "./setOwn.js";

const container = (value) => Array.isArray(value) || isPlainObject(value);

// apply(target, key, value, result) writes a leaf, or leaves it out
export const deepOperator = (apply) =>
  operator((fn) => {
    const call = ({ nested, value, key, source }) =>
      nested ? undefined : fn(value, key, source);
    return (input) => {
      if (!container(input)) return input;
      const copies = new Map();
      const fields = [];

      // Read the graph in key order before any asynchronous results settle.
      const copy = (source) => {
        const known = copies.get(source);
        if (known) return known;
        const array = Array.isArray(source);
        const target = array
          ? new Array(source.length)
          : Object.create(Object.getPrototypeOf(source));
        copies.set(source, target);
        for (const key of Object.keys(source)) {
          const item = source[key];
          const nested = container(item);
          const value = nested ? copy(item) : item;
          if (array) setOwn(target, key, value);
          else fields.push({ nested, value, key, source, target });
        }
        return target;
      };

      const result = copy(input);
      // Written once the results are known: an object is slow to read after a delete
      return next(parallel(fields, call), (results) => {
        for (let i = 0; i < fields.length; i++) {
          const { nested, value, key, target } = fields[i];
          if (nested) setOwn(target, key, value);
          else apply(target, key, value, results[i]);
        }
        return result;
      });
    };
  });
