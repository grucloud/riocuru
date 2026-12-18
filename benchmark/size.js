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
const individual = (names, dist) =>
  names
    .map(
      (k) =>
        "export {default as " +
        k +
        '} from "rubico/' +
        (dist ? "dist/" : "") +
        (Object.hasOwn(rubico, k) ? "" : "x/") +
        k +
        (dist ? ".mjs" : ".js") +
        '";'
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
console.log("esbuild", version, "browser ESM bytes, gzip level 9");
for (const names of [["pipe", "map", "filter", "reduce"], core, shared]) {
  console.log(names.length, "shared exports");
  console.table({
    riocuru: await size(named(names, "../index.js")),
    "rubico ESM": await size(
      named(
        names.filter((k) => Object.hasOwn(rubico, k)),
        "rubico/dist/rubico.mjs"
      ) +
        individual(
          names.filter((k) => !Object.hasOwn(rubico, k)),
          true
        )
    ),
    "rubico per-function ESM": await size(individual(names, true)),
    "rubico per-function CJS": await size(individual(names, false)),
  });
}
console.log("All riocuru exports", await size('export * from "../index.js"'));
