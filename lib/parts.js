export const parts = (path) =>
  typeof path === "symbol"
    ? [path]
    : Array.isArray(path)
    ? path
    : String(path)
        .split(/[.[\]]+/)
        .filter(Boolean);
