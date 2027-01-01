// Counts the tokens of the same tasks in plain JavaScript and with riocuru, after checking that both
// versions give the same results. Run with npm run tokens.
import assert from "node:assert/strict";
import { encode } from "gpt-tokenizer/encoding/o200k_base";
import prettier from "prettier";
import * as riocuru from "../index.js";

const tasks = [
  {
    title: "Save the emails of the verified users",
    name: "processUsers",
    inputs: [25, 0],
    plain: `const processUsers = async (query) => {
  const users = await fetchUsers(query);
  const active = users.filter((user) => user.active);
  const profiles = new Array(active.length);
  let next = 0;
  const worker = async () => {
    while (next < active.length) {
      const index = next++;
      profiles[index] = await fetchProfile(active[index]);
    }
  };
  await Promise.all(Array.from({ length: 10 }, worker));
  const emails = new Set();
  for (const profile of profiles) {
    if (profile.verified) emails.add(profile.email);
  }
  return saveEmails([...emails]);
};`,
    riocuru: `const processUsers = pipe(
  fetchUsers,
  filter(get("active")),
  map.pool(10, fetchProfile),
  filter(get("verified")),
  pluck("email"),
  uniq,
  saveEmails
);`,
  },
  {
    title: "List the names of the active users",
    name: "activeNames",
    inputs: [
      [
        { name: "Cleo", active: true },
        { name: "Ben", active: false },
        { name: "Ada", active: true },
      ],
    ],
    plain: `const activeNames = (users) =>
      users.filter((user) => user.active).map((user) => user.name).sort();`,
    riocuru: `const activeNames = pipe(filter(get("active")), pluck("name"), sort());`,
  },
  {
    title: "Filter and sum",
    name: "total",
    inputs: [
      [
        { paid: true, cents: 5 },
        { paid: false, cents: 1 },
        { paid: true, cents: 7 },
      ],
    ],
    plain: `const total = (orders) =>
      orders.filter((order) => order.paid).reduce((sum, order) => sum + order.cents, 0);`,
    riocuru: `const total = pipe(filter(get("paid")), pluck("cents"), sum);`,
  },
  {
    title: "Update a nested field in a copy",
    name: "ship",
    inputs: [
      { id: 1, delivery: { by: "post", address: { city: "Paris" } } },
      { id: 2 },
    ],
    plain: `const ship = (order) => ({
      ...order,
      delivery: {
        ...order.delivery,
        address: { ...order.delivery?.address, country: "FR" },
      },
    });`,
    riocuru: `const ship = set("delivery.address.country", "FR");`,
  },
  {
    title: "Clean the fields which are present",
    name: "clean",
    inputs: [
      { id: 1, name: " Ada ", email: "A@B.C" },
      { id: 2, name: "Ben " },
    ],
    plain: `const clean = (user) => ({
      ...user,
      ...("name" in user && { name: user.name.trim() }),
      ...("email" in user && { email: user.email.toLowerCase() }),
    });`,
    riocuru: `const clean = evolve({ name: trim, email: toLowerCase });`,
  },
  {
    title: "Keep the latest event of each user",
    name: "latest",
    inputs: [
      [
        { userId: 1, at: 1 },
        { userId: 2, at: 5 },
        { userId: 1, at: 3 },
      ],
    ],
    plain: `const latest = (events) => {
      const byUser = new Map();
      for (const event of events) {
        const current = byUser.get(event.userId);
        if (!current || event.at > current.at) byUser.set(event.userId, event);
      }
      return byUser;
    };`,
    riocuru: `const latest = pipe(groupBy("userId"), map(maxBy("at")));`,
  },
  {
    title: "Load five at a time, in order",
    name: "loadAll",
    inputs: [[1, 2, 3, 4, 5, 6, 7, 8]],
    plain: `const loadAll = async (ids) => {
      const results = new Array(ids.length);
      let next = 0;
      const worker = async () => {
        while (next < ids.length) {
          const index = next++;
          results[index] = await load(ids[index]);
        }
      };
      await Promise.all(Array.from({ length: 5 }, worker));
      return results;
    };`,
    riocuru: `const loadAll = map.pool(5, load);`,
  },
  {
    title: "Read, recover and always close",
    name: "read",
    inputs: ["valid", "invalid"],
    plain: `const read = async (path) => {
      const file = await open(path);
      try {
        return JSON.parse(await file.read());
      } catch (error) {
        return {};
      } finally {
        await file.close();
      }
    };`,
    riocuru: `const read = pipe(
      open,
      tryCatch(pipe(callProp("read"), JSON.parse), () => ({}), callProp("close"))
    );`,
  },
];

const closed = [];
const running = { now: 0, most: 0 };
const services = {
  fetchUsers: async (count) =>
    Array.from({ length: count }, (_, id) => ({ id, active: id % 5 !== 0 })),
  fetchProfile: async ({ id }) => {
    running.now += 1;
    running.most = Math.max(running.most, running.now);
    await new Promise((resolve) => setTimeout(resolve, (id * 7) % 5));
    running.now -= 1;
    return { verified: id % 3 !== 0, email: `user${id % 8}@example.com` };
  },
  saveEmails: async (emails) => ({ saved: emails }),
  load: async (id) => id * 2,
  open: async (path) => ({
    read: async () => (path === "valid" ? '{"id":1}' : "{"),
    close: async () => closed.push(path),
  }),
};
const scope = { ...riocuru, ...services };
const build = (code, name) =>
  new Function(...Object.keys(scope), `${code}; return ${name};`)(
    ...Object.values(scope)
  );
const format = (code) => prettier.format(code, { parser: "babel" }).trim();
const count = (code) => encode(code).length;
const ratio = (plain, short) => `${(plain / short).toFixed(1)}x`;

const totals = { plain: 0, riocuru: 0 };
console.log("| Task | Plain JavaScript | riocuru | Fewer |");
console.log("| --- | --- | --- | --- |");
for (const { title, name, inputs, ...versions } of tasks) {
  const plain = format(versions.plain);
  const short = format(versions.riocuru);
  for (const input of inputs)
    assert.deepEqual(
      await build(short, name)(structuredClone(input)),
      await build(plain, name)(structuredClone(input)),
      title
    );
  const tokens = { plain: count(plain), riocuru: count(short) };
  totals.plain += tokens.plain;
  totals.riocuru += tokens.riocuru;
  console.log(
    `| ${title} | ${tokens.plain} tokens | ${tokens.riocuru} tokens | ${ratio(
      tokens.plain,
      tokens.riocuru
    )} |`
  );
}
assert.equal(closed.length, 4);
assert.equal(running.most, 10);
console.log(
  `| **Total** | **${totals.plain} tokens** | **${
    totals.riocuru
  } tokens** | **${ratio(totals.plain, totals.riocuru)}** |`
);
