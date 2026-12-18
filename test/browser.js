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
    const { pipe, filter, map, reduce, objOf, eq, callProp } = await import(
      "/index.js"
    );
    const sum = await pipe(
      [1, 2, 3],
      map(async (n) => n * 2),
      filter(async (n) => n > 2),
      reduce((a, b) => a + b, 0),
      objOf("sum")
    );
    return [sum, eq(callProp("get", "q"), "ok")(new URLSearchParams("q=ok"))];
  });
  assert.deepEqual(result, [{ sum: 10 }, true]);
  console.log("Chrome", browser.version(), "native ESM smoke test passed");
} finally {
  await browser.close();
}
