import assert from "node:assert/strict";
import test from "node:test";
import { intersectionWith } from "riocuru";

test("intersectionWith keeps unique representatives of the first array", () => {
  const shared = intersectionWith((left, right) => left.id === right.id);
  const rows = [{ id: 2 }, { id: 1 }, { id: 2 }, { id: 3 }];
  const result = shared([
    rows,
    [{ id: 1 }, { id: 2 }],
    [{ id: 2 }, { id: 1 }, { id: 3 }],
  ]);
  assert.deepEqual(result, rows.slice(0, 2));
  assert.equal(result[0], rows[0]);
  assert.deepEqual(shared([rows]), [rows[0], rows[1], rows[3]]);
  assert.deepEqual(shared([]), []);
  assert.deepEqual(shared([rows, []]), []);
  assert.throws(() => intersectionWith("id"), TypeError);
});

test("intersectionWith short-circuits each async search", async () => {
  const visited = [];
  const shared = intersectionWith(async (left, right) => {
    visited.push(right);
    return left === right;
  });
  assert.deepEqual(
    await shared([
      [1, 2],
      [1, 3],
      [1, 4],
    ]),
    [1]
  );
  assert.deepEqual(visited, [1, 1, 1, 3]);
  await assert.rejects(
    intersectionWith(async () => {
      throw new Error("comparison");
    })([[1], [1]]),
    /comparison/
  );
});

test("intersectionWith deduplicates after mixed sync and async matches", async () => {
  const shared = intersectionWith((left, right) =>
    right === 2
      ? Promise.resolve(left === right ? "yes" : false)
      : left === right
  );
  assert.deepEqual(
    await shared([
      [2, 2, 1],
      [2, 1],
    ]),
    [2, 1]
  );
});

test("intersectionWith reuses shared representatives until input order diverges", () => {
  const rows = [{ id: 1 }, { id: 2 }, { id: 3 }];
  const [one, two, three] = rows;
  const shared = intersectionWith((left, right) => left.id === right.id);
  const candidates = [one, { ...one }, three, two, { ...three }];
  assert.deepEqual(shared([candidates, rows]), [one, three, two]);
  assert.deepEqual(shared([candidates, rows.map((row) => ({ ...row }))]), [
    one,
    three,
    two,
  ]);
  assert.deepEqual(shared([candidates, rows, [three, two]]), [three, two]);
});
