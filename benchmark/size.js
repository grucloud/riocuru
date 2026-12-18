import { build, version } from "esbuild";
import { gzipSync } from "node:zlib";
import * as rio from "../index.js";
import rubico from "rubico";
import x from "rubico/x/index.js";
import { fileURLToPath } from "node:url";
const shared = Object.keys(rio).filter(
  (k) => Object.hasOwn(rubico, k) || Object.hasOwn(x, k)
);
const core = shared.filter((k) => Object.hasOwn(rubico, k));
const named = (names, file) =>
  "export {" + names.join(",") + '} from "' + file + '";';
// Rubico's per-function ESM builds
const individual = (names) =>
  names
    .map(
      (k) =>
        "export {default as " +
        k +
        '} from "rubico/dist/' +
        (Object.hasOwn(rubico, k) ? "" : "x/") +
        k +
        '.mjs";'
    )
    .join("\n");
async function size(contents) {
  const lengths = [];
  for (const minify of [false, true]) {
    const { outputFiles } = await build({
      stdin: {
        contents,
        resolveDir: fileURLToPath(new URL(".", import.meta.url)),
      },
      bundle: true,
      format: "esm",
      platform: "browser",
      target: "esnext",
      minify,
      legalComments: "none",
      write: false,
    });
    const bytes = outputFiles[0].contents;
    lengths.push(bytes.length);
    if (minify) lengths.push(gzipSync(bytes, { level: 9 }).length);
  }
  return { raw: lengths[0], min: lengths[1], gzip: lengths[2] };
}
// Rubico from its whole ESM build, with the extension helpers from their own files
const rubicoBuild = (names) =>
  named(
    names.filter((k) => Object.hasOwn(rubico, k)),
    "rubico/dist/rubico.mjs"
  ) + individual(names.filter((k) => !Object.hasOwn(rubico, k)));
const smallest = (a, b) => (a.gzip <= b.gzip ? a : b);
const kb = (bytes) => bytes.toLocaleString("en-US") + " B";

console.log(
  "esbuild",
  version,
  "browser bundles of the imports only, minified, gzip level 9"
);
const rows = {};
for (const [label, names] of [
  ["pipe", ["pipe"]],
  ["pipe, map, filter, reduce", ["pipe", "map", "filter", "reduce"]],
  [`${core.length} core functions both share`, core],
  [`all ${shared.length} functions both share`, shared],
]) {
  const rio = await size(named(names, "../index.js"));
  const whole = { ...(await size(rubicoBuild(names))), build: "ESM build" };
  const each = {
    ...(await size(individual(names))),
    build: "per-function ESM",
  };
  const rub = smallest(whole, each);
  rows[label] = {
    "riocuru gzip": kb(rio.gzip),
    "rubico gzip": kb(rub.gzip),
    "riocuru smaller by": Math.round((1 - rio.gzip / rub.gzip) * 100) + "%",
    "riocuru min": kb(rio.min),
    "rubico min": kb(rub.min),
    "rubico build": rub.build,
  };
}
console.table(rows);
const everything = await size('export * from "../index.js"');
console.log(
  `All ${Object.keys(rio).length} riocuru exports: ${kb(
    everything.gzip
  )} gzip, ${kb(everything.min)} minified`
);
