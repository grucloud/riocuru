import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/")
      return route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><title>riocuru</title>",
      });
    if (!/^\/(?:index|lib\/\w+)\.js$/.test(path)) return route.abort();
    return readFile("." + path).then((body) =>
      route.fulfill({ contentType: "text/javascript", body })
    );
  });
  await page.goto("https://riocuru.test/");
  const result = await page.evaluate(async () => {
    const {
      pipe,
      filter,
      map,
      reduce,
      objOf,
      eq,
      callProp,
      mergeWith,
      memoize,
      countBy,
      indexBy,
      intersectionWith,
      minBy,
      partition,
      sortBy,
      uniqBy,
    } = await import("/index.js");
    const rows = [{ id: 2 }, { id: 1 }, { id: 2 }];
    const ordered = pipe(rows, uniqBy("id"), sortBy("id"));
    const check = [
      indexBy("id")(rows).get(2) === rows[2],
      countBy("id")(rows).get(2),
      minBy("id")(rows) === ordered[0],
      partition(Boolean)([0, 1]),
      await intersectionWith(async (left, right) => left === right)([
        [1, 2],
        [2],
      ]),
    ];
    const sum = await pipe(
      [1, 2, 3],
      map(async (n) => n * 2),
      filter(async (n) => n > 2),
      reduce((a, b) => a + b, 0),
      objOf("sum")
    );
    const merged = await pipe(
      [{ tags: ["old", "extra"] }, { tags: ["new"] }],
      mergeWith({
        customizer: async (left, right) =>
          Array.isArray(left) ? right : undefined,
      })
    );
    const lookup = memoize()(async (id) => ({ id }));
    const first = lookup(7);
    const shared = first === lookup(7) && (await first).id === 7;
    return [
      check,
      shared,
      merged,
      sum,
      eq(callProp("get", "q"), "ok")(new URLSearchParams("q=ok")),
    ];
  });
  assert.deepEqual(result, [
    [true, 2, true, [[1], [0]], [2]],
    true,
    { tags: ["new"] },
    { sum: 10 },
    true,
  ]);
  console.log("Chrome", browser.version(), "native ESM smoke test passed");
} finally {
  await browser.close();
}
