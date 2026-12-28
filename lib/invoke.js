export const invoke = (fn, args) =>
  args.length === 1 ? fn(args[0]) : fn(...args);
