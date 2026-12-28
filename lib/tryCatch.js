import { invoke } from "./invoke.js";
import { next } from "./next.js";
import { pending } from "./pending.js";

const withRecovery =
  (attempt, recover) =>
  (...args) => {
    try {
      const result = invoke(attempt, args);
      return pending(result) ? recoverAsync(result, recover, args) : result;
    } catch (error) {
      return recover(error, ...args);
    }
  };

const recoverAsync = (result, recover, args) =>
  Promise.resolve(result).catch((error) => recover(error, ...args));

// Keep cleanup outside recovery so a cleanup error is never caught twice.
export const tryCatch = (attempt, recover, finalize) => {
  const run = recover ? withRecovery(attempt, recover) : attempt;
  if (!finalize) return run;
  return (...args) => {
    let result;
    try {
      result = invoke(run, args);
      if (pending(result))
        return Promise.resolve(result).finally(() => invoke(finalize, args));
    } catch (error) {
      return next(invoke(finalize, args), () => {
        throw error;
      });
    }
    return next(invoke(finalize, args), () => result);
  };
};
