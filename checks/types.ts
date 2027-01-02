import {
  append,
  evolve,
  lazy as lazyIterator,
  lazyAsync,
  take,
  drop,
  first,
  type LazyIterator,
  type LazyAsyncIterator,
  at,
  endsWith,
  join,
  match,
  matchAll,
  prepend,
  replace,
  replaceAll,
  indexOf,
  slice,
  split as splitStr,
  startsWith,
  toLowerCase,
  toUpperCase,
  trim,
  map,
  mergeWith,
  memoize,
  pick,
  omit,
  pipe,
  compose,
  filter,
  filterOut,
  reduce,
  reduceRight,
  scan,
  reject,
  all,
  applyTo,
  objOf,
  pluck,
  values,
  get,
  groupBy,
  indexBy,
  sortKeys,
  sort,
  reverse,
  sortBy,
  uniqBy,
  countBy,
  minBy,
  partition,
  pairwise,
  sum,
  filterMap,
  findLast,
  findLastIndex,
  mapKeys,
  takeLast,
  dropLast,
  zip,
  intersectionWith,
  callProp,
  eq,
  not,
  assign,
  flatMap,
  switchCase,
  when,
  unless,
  tryCatch,
  transform,
  Transducer,
  isFunction,
  isNil,
  isPlainObject,
  isString,
} from "riocuru";
declare const inputRecord: unknown;
if (isPlainObject(inputRecord)) {
  const record: Record<string, unknown> = inputRecord;
  // @ts-expect-error The guard does not establish the type of a field.
  const id: string = inputRecord.id;
}
declare const optionalName: string | undefined | null;
if (isNil(optionalName)) {
  const missing: null | undefined = optionalName;
} else {
  const name: string = optionalName;
}
const inc = (n: number) => n + 1;
const incAsync = async (n: number) => n + 1;
const numbers: number[] = pipe([1, 2], map(inc));
const label: Promise<string> = pipe(1, incAsync, (n) => String(n));
const result: Promise<number> = compose(inc, incAsync)(2);
const lazy: Promise<string> = pipe(inc, incAsync, (n) => String(n))(1);
const ys: Promise<number[]> = map.pool(2, incAsync)([1, 2]);
const z: Promise<number[]> = filter(async (n: number) => n > 0)([1]);
const total: number = reduce((a: number, x: number) => a + x, 0)([1, 2]);
const rejected: Promise<never> = reject(new Error("boom"));
const pipedReject: Promise<never> = pipe(
  "boom",
  (msg) => new Error(msg),
  reject
);
const nullSeedTotal: number | null = reduce(
  (a: number | null, x: number) => (a === null ? x : a + x),
  null
)([1, 2]);
const asyncSeedTotal: Promise<number> = reduce(
  (a: number, x: number) => a + x,
  async () => 10
)([1, 2]);
const totals: number[] = scan((a: number, x: number) => a + x, 0)([1, 2]);
const totalsWithoutSeed: number[] = scan((a: number, x: number) => a + x)([
  1, 2,
]);
const lengths: number[] = scan(
  (a: number, x: string) => a + x.length,
  0
)(new Set(["a"]));
const asyncTotals: Promise<number[]> = scan(
  async (a: number, x: number) => a + x,
  0
)([1, 2]);
const asyncSeedTotals: Promise<number[]> = scan(
  (a: number, x: number) => a + x,
  async () => 10
)([1, 2]);
const rightTotal: number = reduceRight(
  (a: number, x: number) => a + x,
  0
)([1, 2]);
const rightOptional: number | undefined = reduceRight(
  (a: number, x: number) => a + x
)([1, 2]);
const rightAsyncSeed: Promise<number> = reduceRight(
  (a: number, x: number) => a + x,
  async () => 10
)([1, 2]);
const grouped: Map<string, { name: string }[]> = groupBy("name")([
  { name: "a" },
]);
const thing: Promise<{ a: number }> = all({ a: incAsync })(3);
const user: { id: number } = objOf("id")(applyTo(1)(inc));
const names: string[] = pluck("name")([{ name: "bob" }]);
const foo: string = get("a.b")({ a: { b: "hello" } });
const pred: boolean | Promise<boolean> = eq(
  callProp("get", "a"),
  "b"
)(new URLSearchParams());
const foo2: number[] = flatMap((n: number) => [n, n])([1]);
const negated: boolean = not((n: number) => n > 0)(1);
const negatedAsync: Promise<boolean> = not(incAsync)(1);
const negatedValue: boolean = not(true)();
const assigned: Promise<{ n: number }> = assign({ n: incAsync })({});
// @ts-expect-error variadic stages only
pipe(1, [inc]);
// @ts-expect-error no stage arrays
compose([inc]);
// @ts-expect-error variadic cases only
switchCase([inc]);
// @ts-expect-error map has no eager form
map([1], inc);

const sign: string = switchCase((x: number) => x > 0, "yes", "no")(2);
const labelAsync: Promise<string> = switchCase(
  async (x: number) => x === 1,
  () => "one",
  "many"
)(1);
// @ts-expect-error missing fallback
switchCase(inc, inc);

// @ts-expect-error the stage expects a number
pipe("text", inc);
// @ts-expect-error incompatible composition
compose(inc, (n: number) => String(n));

const cleaned: number = tryCatch(
  inc,
  () => 0,
  (n) => n.toFixed()
)(1);
const asyncCleanup: Promise<number> = tryCatch(
  inc,
  () => 0,
  async () => {}
)(1);
const recovered: Promise<string | number> = tryCatch(
  incAsync,
  () => "fallback",
  () => {}
)(1);
const cleanupOnly: Promise<number> = tryCatch(inc, undefined, async (n) =>
  n.toFixed()
)(1);
const stringCleanup = (x: string) => x;
// @ts-expect-error cleanup receives the attempt's original arguments
tryCatch(inc, () => 0, stringCleanup);

const odds: Promise<number[]> = Promise.resolve(
  transform(
    compose(
      Transducer.filter((n: number) => n % 2),
      Transducer.map(inc)
    ),
    [] as number[]
  )([1, 2, 3])
);
const text: Promise<string> = Promise.resolve(
  transform(Transducer.passthrough, "")([1])
);
const set: Promise<Set<number>> = Promise.resolve(
  transform(Transducer.passthrough, async () => new Set<number>())([1])
);
// @ts-expect-error: a transducer is a function
transform("map", []);
const joined: string = prepend("x::")(undefined);
const suffixed: string = append("::y")(1);
const appended: number[] = append([2])([1]);
const whenConst: string | number = when((x: number) => x > 0, "big")(1);
const unlessConst: string = unless(Boolean, "")("ok");
const whenAsyncConst: Promise<string | number> = when(
  async (x: number) => x > 0,
  "big"
)(1);
const unlessAsyncConst: Promise<string | null> = unless(
  async (x: string | null) => Boolean(x),
  ""
)(null);

const combine = mergeWith({ customizer: () => undefined });
const merged = combine([
  { nested: { x: 1 }, state: "old" },
  { nested: { y: true } },
  { state: 2 },
]);
const nestedX: number = merged.nested.x;
const nestedY: boolean = merged.nested.y;
const state: number = merged.state;
const addScores = mergeWith({
  customizer: async (a, b, key) =>
    key === "score" ? Number(a) + Number(b) : undefined,
});
const mergedAsync: Promise<{ score: number }> = addScores([
  { score: 1 },
  { score: 2 },
]);
const mergedArray: number[] = combine([[1, 2], [3]]);
// @ts-expect-error The stage accepts an array of records.
combine({});
// @ts-expect-error Only the options object is accepted.
mergeWith(() => undefined);
const pipedMerge = pipe([{ first: 1 }, { second: "two" }], combine);
const configs: { name: string }[] = [{ name: "a" }, { name: "b" }];
const configName: string = combine(configs).name;

const memoizedInc = memoize()(inc);
const cachedNumber: number | undefined = memoizedInc.cache.get(1);
const memoizedLabel: number = pipe(1, memoizedInc);
const memoizeByIdAndLang = memoize({
  resolver: (id: number, lang: string) => `${id}/${lang}`,
});
const cachedLookup = memoizeByIdAndLang(
  async (id: number, lang: string) => lang + id
);
const memoizedPromise: Promise<string> = cachedLookup(1, "fr");
const cachedPromise: Promise<string> | undefined =
  cachedLookup.cache.get("1/fr");
const noArgs = memoize({})(() => false);
noArgs.cache.delete(undefined);
const withReceiver = memoize()(function (this: { scale: number }, n: number) {
  return this.scale * n;
});
const scaled: number = withReceiver.call({ scale: 2 }, 3);
// @ts-expect-error The receiver must provide scale.
withReceiver(2);
// @ts-expect-error The default key is a number.
memoizedInc.cache.get("1");
// @ts-expect-error The resolver returns a string.
cachedLookup.cache.delete(1);
// @ts-expect-error The original function requires a language.
cachedLookup(1);
// @ts-expect-error Resolver and function must accept the same input.
memoize({ resolver: (value: string) => value })(inc);
const applied: number = applyTo(2)((n: number) => n + 1);
const called: number = applyTo()(() => 1);
const calledDefault: number = applyTo()((n: number = 1) => n);
const resolveOption = when(isFunction, applyTo());
const resolveUnless = unless(isString, applyTo());
// @ts-expect-error applyTo() has no value for a required parameter
applyTo()((n: number) => n);

type Row = { id: number; name: string; active: boolean };
declare const rows: Row[];
declare const stream: AsyncIterable<Row>;
const byId: Map<number, Row> = indexBy(get("id"))(rows);
const totalsByName: Map<string, number> = countBy(get("name"))(rows);
const byPath: Map<number, Row> = indexBy("id")(rows);
const byKey: Map<number, Row> = indexBy((row: Row) => row.id)(rows);
const orderedRow: Row = pipe(rows[0], sortKeys);
const orderedRows: Row[] = pipe(rows, sortKeys.deep({ exclude: ["id"] }));
const reverseRow: Row = sortKeys.with((left, right) =>
  right.localeCompare(left)
)(rows[0]);
const reversedNames: string[] = pipe(["b", "a"] as const, reverse);
const reversedBytes: Uint8Array = reverse(new Uint8Array([2, 1]));
// @ts-expect-error reverse needs an array
reverse("ab");
const sortedNames: string[] = pipe(["b", "a"] as const, sort());
const byName: Row[] = pipe(
  rows,
  sort((a: Row, b: Row) => a.name.localeCompare(b.name))
);
const sortedBytes: Uint8Array = pipe(new Uint8Array([2, 1]), sort());
const sortedPrices: number[] = pipe(
  [10, 2],
  sort((a, b) => a - b)
);
const descendingBytes: Uint8Array = pipe(
  new Uint8Array([1, 4]),
  sort((a, b) => b - a)
);
const sortedNumbers: number[] = sort<number>((a, b) => a - b)([2, 1]);
// @ts-expect-error sort requires a synchronous comparator
sort(async () => 0);
// @ts-expect-error incompatible element type
sort<number>((a, b) => a - b)(["x"]);
// @ts-expect-error strings have no toSorted method
sort()("abc");
const sorted: Row[] = sortBy(get("name"))(rows);
const labels = ["start", "end"] as const;
const labelled: ["start" | "end", number][] = pipe([1, 2], zip(labels));
const neighbours: [Row, Row][] = pipe(rows, pairwise);
const adjacentLabels: ["start" | "end", "start" | "end"][] = pairwise(labels);
// @ts-expect-error the configured array supplies the first element
const swapped: [number, string][] = pipe([1, 2], zip(labels));
// @ts-expect-error zip takes arrays
zip("abc");
// @ts-expect-error pairwise takes an array
pairwise(new Set([1, 2]));
const uniqueRows: Row[] = uniqBy("id")(rows);
const split: [Row[], Row[]] = partition(get("active"))(rows);
const minimum: Row | undefined = minBy(get("id"))(rows);
const sharedRows: Row[] = intersectionWith(
  (left: Row, right: Row) => left.id === right.id
)([rows, rows]);
const streamed: Promise<Map<number, Row>> = indexBy("id")(stream);
const asyncCounts: Promise<Map<number, number>> = countBy(incAsync)([1, 2]);
const asyncSorted: Promise<number[]> = sortBy(incAsync)([1, 2]);
const asyncMin: Promise<number | undefined> = minBy(incAsync)([1, 2]);
const asyncUnique: Promise<number[]> = uniqBy(incAsync)([1, 2]);
const asyncSplit: Promise<[number[], number[]]> = partition(incAsync)([1, 2]);
const asyncShared: Promise<number[]> = intersectionWith(
  async (left: number, right: number) => left === right
)([[1], [2]]);
// @ts-expect-error The selector expects rows.
sortBy((row: Row) => row.id)([1, 2]);
const byConstant: Map<string, Row> = indexBy(() => "one")(rows);
const byPipe: Map<number, Row> = pipe(rows, indexBy(get("id")));
const countByPipe: Map<number, number> = pipe(rows, countBy("id"));
// @ts-expect-error id keys are numbers.
const wrongById: Map<string, Row> = indexBy(get("id"))(rows);
// @ts-expect-error Asynchronous callbacks cannot return synchronous maps.
const wrongCounts: Map<number, number> = countBy(incAsync)([1, 2]);

type PendingKey = { id: Promise<number> };
declare const pendingRows: PendingKey[];
const pendingSorted: Promise<PendingKey[]> = sortBy(get("id"))(pendingRows);
const pendingMin: Promise<PendingKey | undefined> | undefined = minBy(
  get("id")
)(pendingRows);
const pendingSplit: Promise<[PendingKey[], PendingKey[]]> = partition(
  get("id")
)(pendingRows);

const trimmed: string = pipe("  Hello  ", trim, toLowerCase);
const upper: string = pipe("hello", toUpperCase);
const parts: string[] = pipe("a:b:c", splitStr(":"));
const joinedStr: string = pipe(["a", "b"], join("-"));
const secondLast: string | undefined = pipe(["a", "b", "c"], at(-2));
const lastChar: string | undefined = pipe("abc", at(-1));
const position: number = pipe(["a", "b"] as const, indexOf("b"));
const slash: number = pipe("src/lib", indexOf("/", 1));
const byte: number = pipe(new Uint8Array([10]), indexOf(10));
// @ts-expect-error a Set has no indexOf
indexOf(1)(new Set([1]));
// @ts-expect-error fromIndex must be numeric
indexOf("x", "1");
const subArr: number[] = pipe([1, 2, 3, 4], slice(1, 3));
const subStr: string = pipe("abcdef", slice(1, 4));
const replaced: string = pipe("a-b-c", replace("-", "_"));
const replacedAll: string = pipe("a-b-c", replaceAll("-", "_"));
const hasPrefix: boolean = pipe("arn:aws:s3", startsWith("arn:"));
const hasSuffix: boolean = pipe("file.js", endsWith(".js"));
const matched: RegExpMatchArray | null = pipe("v123", match(/\d+/));
const allMatched: RegExpExecArray[] = pipe("v1.2", matchAll(/\d+/g));
const firstGroups: (string | undefined)[] = allMatched.map(([, one]) => one);
// @ts-expect-error matchAll needs a pattern
matchAll();

const selected = filter.deep((value, key, parent) => parent[key] === value)([
  { id: 1 },
]);
const selectedId: number | undefined = selected[0].id;
const cleanedProfile = await filterOut.deep(async (value) => value == null)({
  user: { created: new Date() },
});
const created: Date | undefined = cleanedProfile.user?.created;

const publicGroups = pipe(
  { groups: [{ users: [{ id: 1, token: "private", password: "secret" }] }] },
  omit("groups[].users[].token", "groups[].users[].password")
);
const publicId: number = publicGroups.groups[0].users[0].id;
// @ts-expect-error the wildcard removes the token from every user
publicGroups.groups[0].users[0].token;
omit([["users[]", "app.id"]]);

const pickedGroups = pipe(
  { groups: [{ users: [{ id: 1, name: "Ada", password: "secret" }] }] },
  pick("groups[].users[].id", "groups[].users[].name")
);
const pickedId: number = pickedGroups.groups[0].users[0].id;
const pickedName: string = pickedGroups.groups[0].users[0].name;
// @ts-expect-error only selected properties are available
pickedGroups.groups[0].users[0].password;
pick([["users[]", "app.id"]]);

const mappedProfile = pipe(
  { users: [{ id: 1, registered: new Date() }], scores: [1] },
  map.deep((value, key, parent) => String(parent[key] ?? value))
);
const mappedId: string = mappedProfile.users[0].id;
const mappedDate: string = mappedProfile.users[0].registered;
const originalScore: number = mappedProfile.scores[0];
const mappedAsync = await map.deep(async (value) => Number(value))({
  nested: { amount: "12" },
});
const mappedAmount: number = mappedAsync.nested.amount;

const directory = { users: [{ name: "Ada", id: 1 }], owner: { name: "Ben" } };
const nestedNames: string[] = pipe(directory, pluck.deep("name"));
const nestedValues: (string | number)[] = pipe(directory, values.deep());
// @ts-expect-error name is a string field
const numericNames: number[] = pluck.deep("name")(directory);

const lazyNumbers: LazyIterator<number> = lazyIterator([1, 2]);
const lazyMapped: LazyIterator<string> = map((n: number) => String(n))(
  lazyNumbers
);
const lazyFiltered: LazyIterator<number> = filter((n: number) => n > 0)(
  lazyNumbers
);
const lazyFlat: LazyIterator<number> = flatMap((n: number) => [n, n])(
  lazyNumbers
);
const lazyFirst: number | undefined = first(lazyNumbers);
const lazyTaken: LazyIterator<number> = take(1)(lazyNumbers);
const lazyDropped: LazyIterator<number> = drop(1)(lazyNumbers);
const iteratorTaken: number[] = Array.from(take(1)([1, 2].values()));
// @ts-expect-error an ordinary iterator does not become lazy
const iteratorDropped: LazyIterator<number> = drop(1)([1, 2].values());
const iteratorMapped: Promise<number[]> = pipe(
  [1, 2].values(),
  take(1),
  map(async (n: number) => n),
  (numbers) => numbers
);
// @ts-expect-error a lazy stage cannot wait for a promise
map(async (n: number) => n)(lazyNumbers);
// @ts-expect-error nor when only some results are promises
map((n: number) => (n > 1 ? Promise.resolve(n) : n))(lazyNumbers);
// @ts-expect-error a promise is not a boolean
filter(async (n: number) => n > 1)(lazyNumbers);
// @ts-expect-error a lazy stage cannot wait for a promise
flatMap(async (n: number) => [n])(lazyNumbers);
pipe(
  [1, 2],
  // @ts-expect-error in a pipe too
  lazyIterator,
  map(async (n: number) => n)
);
const promised = lazyIterator([{ id: Promise.resolve(1), name: "a" }]);
// @ts-expect-error the property is a promise
pluck("id")(promised);
// @ts-expect-error filterOut cannot wait for a promise
filterOut(async (n: number) => n > 1)(lazyNumbers);
const promisedNames: LazyIterator<string> = pluck("name")(promised);
const pluckedInPipe: LazyIterator<string> = pipe(
  [{ name: "a" }],
  lazyIterator,
  pluck("name")
);
const nestedLazy = lazyIterator([
  { a: { b: 1 }, then: "later", d: new Date() },
]);
const pluckedPath: LazyIterator<number> = pluck("a.b")(nestedLazy);
const pluckedDate: LazyIterator<Date> = pluck("d")(nestedLazy);
const pluckedObject: LazyIterator<{ b: number }> = pluck("a")(nestedLazy);
const pluckedLength: LazyIterator<number> = pluck("length")(
  lazyIterator(["a"])
);
interface Named {
  name?: string;
}
const pluckedOptional: LazyIterator<string | undefined> = pluck("name")(
  lazyIterator([] as Named[])
);
const pluckedAny: LazyIterator<any> = pluck("x")(lazyIterator([] as any[]));
// @ts-expect-error the nested property is a promise
pluck("a.b")(lazyIterator([{ a: { b: Promise.resolve(1) } }]));
const promisedUsers = lazyIterator([{ user: { id: Promise.resolve(1) } }]);
// @ts-expect-error an array path selects the same promise as "user.id"
pluck(["user", "id"] as const)(promisedUsers);
const emptyRows: { id: Promise<number> }[] = [];
// @ts-expect-error an empty input returns an array synchronously
pluck("id")(emptyRows).then();
const eagerPluckedInPipe: string[] = pipe([{ name: "a" }], pluck("name"));
pipe(
  [{ id: Promise.resolve(1) }],
  // @ts-expect-error the property is a promise, in a pipe too
  lazyIterator,
  pluck("id")
);
const eagerPlucked: number[] | Promise<number[]> = pluck("id")([
  { id: Promise.resolve(1) },
]);
const eagerPluckedAwaited: Promise<number[]> = pipe(
  emptyRows,
  pluck("id"),
  async (ids) => ids
);
const literalPath: LazyIterator<number> = pluck(["a", "b"])(nestedLazy);
const literalEagerPath: number[] = pluck(["a", "b"])([{ a: { b: 1 } }]);
const indexedPath: LazyIterator<number> = pluck(["a", 0])(
  lazyIterator([{ a: [1] }])
);
// @ts-expect-error a literal array path selects a promise
pluck(["user", "id"])(promisedUsers);
pipe(
  [{ user: { id: Promise.resolve(1) } }],
  // @ts-expect-error a dotted path, in a pipe
  lazyIterator,
  pluck("user.id")
);
pipe(
  [{ user: { id: Promise.resolve(1) } }],
  // @ts-expect-error an array path, in a pipe
  lazyIterator,
  pluck(["user", "id"])
);
const pathInPipe: LazyIterator<number> = pipe(
  [{ user: { id: 1 } }],
  lazyIterator,
  pluck(["user", "id"])
);
// The type of a path which is only known at run time is unknown
const anyKey = "name" as string;
const unknownKey: LazyIterator<unknown> = pluck(anyKey)(
  lazyIterator([] as Named[])
);
const unknownPath: LazyIterator<unknown> = pluck([anyKey])(
  lazyIterator([] as Named[])
);
const iteratorFirst: number | undefined = first([1, 2].values());
async function* asyncNumbers() {
  yield 1;
}
const asyncFirst: Promise<number | undefined> = first(asyncNumbers());
const asyncFirstInPipe: Promise<number | undefined> = pipe(
  asyncNumbers(),
  first,
  (item) => item
);
const firstLetter: string | undefined = first("abc");
const firstOfTuple: number | undefined = first([1, 2] as const);
const firstExplicit: number | undefined = first<number>([1]);
const firstInPipe: number | undefined = pipe([1, 2], first);
const takenFirst: number | undefined = pipe([1, 2].values(), take(1), first);
const completed = lazyNumbers.next();
if (completed.done) {
  // @ts-expect-error a generator can return any value
  const nothing: undefined = completed.value;
} else {
  const item: number = completed.value;
}
const lazyAny: LazyIterator<any> = map((n: any): any => n)(lazyNumbers);
// @ts-expect-error a set cannot be sliced
take(1)(new Set([1]));
const eagerTaken: number[] = take(1)([1, 2] as const);
const eagerDropped: string = drop(1)("abc");
const lazyPiped: number[] = pipe(
  [1, 2],
  lazyIterator,
  filter((n: number) => n > 0),
  map(inc),
  take(1),
  (it) => Array.from(it)
);
const eagerSeries: number[] = map.series(inc)(lazyNumbers);
const eagerPool: number[] = map.pool(2, inc)(lazyNumbers);
const lazyPlucked: LazyIterator<number> = pluck("id")(
  lazyIterator([{ id: 1 }])
);

// Slicing can change the contents of a string literal.
const takenString: string = take(1)("abc");
// @ts-expect-error take returns "a", not the input literal
const takenLiteral: "abc" = take(1)("abc");
// @ts-expect-error drop returns "bc", not the input literal
const droppedLiteral: "abc" = drop(1)("abc");

declare const pages: AsyncGenerator<{ Items: { id: number }[] }>;
const asyncPages: LazyAsyncIterator<{ Items: { id: number }[] }> =
  lazyAsync(pages);
const asyncIds: LazyAsyncIterator<number> = pipe(
  pages,
  lazyAsync,
  flatMap((page: { Items: { id: number }[] }) => page.Items),
  map((item: { id: number }) => item.id)
);
// The items of an array of promises, and the results of an async callback, are awaited
const asyncItems: LazyAsyncIterator<number> = lazyAsync([Promise.resolve(1)]);
const asyncMapped: LazyAsyncIterator<number> = map(incAsync)(asyncItems);
const asyncFiltered: LazyAsyncIterator<number> = filter(
  async (n: number) => n > 1
)(asyncItems);
const asyncFlat: LazyAsyncIterator<number> = flatMap(async (n: number) => [n])(
  asyncItems
);
const asyncNested: LazyAsyncIterator<number> = flatMap(async function* (
  n: number
) {
  yield n;
})(asyncItems);
const asyncNestedPages: Promise<{ id: number } | undefined> = pipe(
  ["a", "b"],
  lazyAsync,
  flatMap((table: string) => pages),
  flatMap((page: { Items: { id: number }[] }) => page.Items),
  first
);
const asyncPlucked: LazyAsyncIterator<number> = pluck("id")(
  lazyAsync([{ id: Promise.resolve(1) }])
);
const asyncTaken: LazyAsyncIterator<number> = take(1)(drop(1)(asyncItems));
const asyncFirstItem: Promise<number | undefined> = first(asyncItems);
const asyncSum: Promise<number> = reduce(
  (a: number, n: number) => a + n,
  0
)(asyncItems);
const asyncEnd: Promise<number[]> = pipe(
  [1, 2],
  lazyAsync,
  map(incAsync),
  take(1),
  (items) => Array.fromAsync(items)
);
const asyncPipedTake: Promise<number | undefined> = pipe(
  lazyIterator([1]),
  lazyAsync,
  filter(async (n: number) => n > 1),
  take(1),
  first
);
// @ts-expect-error a record is not iterable
lazyAsync({ a: 1 });
// @ts-expect-error take needs lazyAsync first
take(1)(pages);
// @ts-expect-error a lazy iterator is synchronous
lazyIterator(asyncItems);
// @ts-expect-error the callback expects a number
map((n: number) => n)(lazyAsync(["a"]));

type Exact<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const evolveRules = { name: (s: string) => s.length, id: (n: number) => n };
const evolved = evolve(evolveRules)({ name: "a", id: 1, tag: true });
const evolvedExact: Exact<
  typeof evolved,
  { name: number; id: number; tag: boolean }
> = true;
const evolvedMissing: { tag: boolean; id: number } = evolve(evolveRules)({
  tag: true,
  id: 1,
});
const evolvedPiped: { price: number; tag: string } = pipe(
  { price: 1, tag: "x" },
  evolve({ price: (price) => price * 2 })
);
const evolvedAsync: Promise<{ id: number; tag: string }> = evolve({
  id: incAsync,
})({ id: 1, tag: "x" });
const evolvedAsyncPiped: Promise<number> = pipe(
  { id: 1, tag: "x" },
  evolve({ id: incAsync }),
  (x) => x.id
);
const evolvedOptional = evolve({ id: incAsync })({} as { id?: number });
const evolvedOptionalExact: Exact<
  typeof evolvedOptional,
  { id?: number } | Promise<{ id?: number }>
> = true;
const evolvedNull = evolve(evolveRules)({ id: 1 } as { id: number } | null);
const evolvedNullExact: Exact<typeof evolvedNull, { id: number } | null> = true;
const evolvedNested: { user: { name: string; age: number } } = pipe(
  { user: { name: " Ada ", age: 36 } },
  evolve({ user: evolve({ name: trim }) })
);
// @ts-expect-error the function of name expects a string
evolve(evolveRules)({ name: 1 });
// @ts-expect-error a rule is a function
evolve({ name: 1 });
// @ts-expect-error id is now a number
const evolvedWrong: { name: string } = evolve(evolveRules)({ name: "a" });
const evolvedNestedAsync: Promise<{ user: { id: number; tag: string } }> =
  evolve({ user: evolve({ id: incAsync }) })({ user: { id: 1, tag: "x" } });
// @ts-expect-error the nested function of name expects a string
evolve({ user: evolve(evolveRules) })({ user: { name: 1 } });

const sumOfNumbers: number = pipe([2, 3], sum);
const asyncTotal: Promise<number> = pipe(lazyAsync([2, 3]), sum);
const kept: number[] = pipe(
  [1, 2],
  filterMap((n: number) => (n > 1 ? n : null))
);
const keptAsync: Promise<number[]> | [] = pipe([1, 2], filterMap(incAsync));
const latest: Row | undefined = pipe(
  rows,
  findLast((row: Row) => row.active)
);
const latestIndex: number = pipe(
  rows,
  findLastIndex((row: Row) => row.active)
);
const asyncIndex: Promise<number> | -1 = pipe([1, 2], findLastIndex(incAsync));
const lastKey: string | -1 = findLastIndex(Boolean)({ a: 1 });
const renamedKeys: Record<string, number> = pipe(
  { A: 1 },
  mapKeys((key) => key.toLowerCase())
);
const renamedMap: Map<string, number> | Promise<Map<string, number>> = pipe(
  new Map([[1, 2]]),
  mapKeys(async (key: number) => String(key))
);
const tailLabels: string[] = pipe(labels, takeLast(1));
const prefixText: string = pipe("abc", dropLast(1));
const tailBytes: Uint8Array = pipe(new Uint8Array([1]), takeLast(0));
// @ts-expect-error only numbers can be summed
sum(["1", "2"]);
// @ts-expect-error tail slices need a sliceable sequence
dropLast(2)(new Set([1]));
// @ts-expect-error a synchronous lazy iterator cannot await a mapper
filterMap(incAsync)(lazy([1, 2]));

import * as sequences from "../index.js";
const matchCount: number = sequences.count((x: number) => x > 1)([2]);
const asyncCount: Promise<number> = sequences.count(async (x: number) => x > 1)(
  [2]
);
const low: number = sequences.min(sequences.range(1, 3));
const high: number = sequences.max(sequences.range(1)(3));
const lineNumber: number = sequences.lastIndexOf("")(sequences.lines("a\n"));
const slashPosition: number = sequences.lastIndexOf("/")("a/b");
// @ts-expect-error numeric collection required
sequences.min(["1"]);

const truthyItems: number[] = sequences.compact([1, false, null, 0] as const);
const keptRows: number[] = sequences.intersection([1])([1, 2]);
const missingRows: Set<number> = sequences.difference([1])(new Set([2]));
const noRows: Promise<boolean> = sequences.none(async (row: number) => row > 0)(
  [1]
);
const missingName: boolean = sequences.excludes("a")("bc");
const named: boolean = sequences.isNotEmpty("ok");
const bounded: number = sequences.clamp(0, 10)(7);
const batchRows: number[][] = sequences.chunk(2)([1, 2]);
const textParts: string[] = sequences.chunk(2)("abc");
const subtotal: number = sequences.sumBy((n: number) => n * 2)([1]);
const asyncSubtotal: Promise<number> = sequences.sumBy(async (n: number) => n)([
  2,
]);
// @ts-expect-error selectors return numbers
sequences.sumBy((s: string) => s);
// @ts-expect-error chunk requires a sequence with slice
sequences.chunk(1)(new Set([2]));
const slicedRows: number[][] = sequences.pipe([1, 2], sequences.chunk(1));
const slicedText: string[] = sequences.pipe("abcd", sequences.chunk(2));
const summedRows: number = sequences.pipe(
  [{ amount: 1 }],
  sequences.sumBy(sequences.get("amount"))
);

const paddedId: string = sequences.pipe("12", sequences.padStart(4, "0"));
const paddedLabel: string = sequences.pipe("id", sequences.padEnd(6));
const border: string = sequences.pipe("-", sequences.repeat(10));
const pageLabels: string[] = sequences.pipe(
  3,
  sequences.times((i) => String(i))
);
const offsets: number[] = sequences.times(2, (i) => i * 10);
const noPages: [] = sequences.times(0, async (i) => i);
const pagesAsync: Promise<number[]> = sequences.times(2, async (i) => i + 1);
// @ts-expect-error padding needs a string input
sequences.padStart(3)(42);
// @ts-expect-error the callback receives just the index
sequences.times(3, (i: number, value: number) => value + i);

// Literal counts determine whether an async times stage can return an empty array.
const pipedPages: Promise<number[]> = sequences.pipe(
  3,
  sequences.times(async (i) => i)
);
const pipedEmpty: [] = sequences.pipe(
  0,
  sequences.times(async (i) => i)
);
declare const unknownCount: number;
const maybePages: Promise<number[]> | [] = sequences.pipe(
  unknownCount,
  sequences.times(async (i) => i)
);
// @ts-expect-error an unknown count might be zero
const alwaysPages: Promise<number[]> = sequences.pipe(
  unknownCount,
  sequences.times(async (i) => i)
);
const pageLength = (pages: number[]) => pages.length;
const zeroLength: number = sequences.pipe(
  0,
  sequences.times(async (i) => i),
  pageLength
);
const positiveLength: Promise<number> = sequences.pipe(
  3,
  sequences.times(async (i) => i),
  pageLength
);
// @ts-expect-error a zero count skips the async callback even in a longer pipeline
const unknownLength: Promise<number> = sequences.pipe(
  unknownCount,
  sequences.times(async (i) => i),
  pageLength
);
sequences.pipe([1, 2], (values) => values.push(3));

const emptyCount: 0 = sequences.count(incAsync)([]);
const emptyNone: true = sequences.none(incAsync)([]);
const emptyTotal: 0 = sequences.sumBy(incAsync)([]);
const emptyIndex: -1 = findLastIndex(incAsync)([]);
const emptyMapped: [] = filterMap(incAsync)([]);
const emptyKeys: Record<string, never> | Promise<Record<string, never>> =
  mapKeys(async (key) => key)({});
declare const maybeEmpty: number[];
// @ts-expect-error empty arrays return zero synchronously
sequences.count(incAsync)(maybeEmpty).then(Number);
// @ts-expect-error an empty map is returned synchronously
mapKeys(async (key) => key)(new Map<string, number>()).then(Boolean);
const keepLength = (length: number) => length;
const longPositive: Promise<number> = sequences.pipe(
  3,
  sequences.times(incAsync),
  pageLength,
  keepLength,
  keepLength,
  keepLength,
  keepLength
);
const longZero: number = sequences.pipe(
  0,
  sequences.times(incAsync),
  pageLength,
  keepLength,
  keepLength,
  keepLength,
  keepLength
);
const longIdentity: Promise<number> = sequences.pipe(
  3,
  sequences.times(incAsync),
  sequences.size,
  sequences.identity,
  sequences.identity,
  sequences.identity,
  sequences.identity
);
const longEmpty: number = sequences.pipe(
  0,
  sequences.times(incAsync),
  sequences.size,
  sequences.identity,
  sequences.identity,
  sequences.identity,
  sequences.identity
);
const inferredKept = pipe(maybeEmpty, filterMap(incAsync));
const directMaybe: Promise<number[]> | [] = filterMap(incAsync)(maybeEmpty);
const maybeKept: Promise<number[]> | [] = inferredKept;
// @ts-expect-error a dynamic array can be empty
inferredKept.then(Boolean);

const opaque: {} = { one: 1 };
// @ts-expect-error an object without declared keys may have enumerable entries
const opaqueCount: 0 = sequences.count(incAsync)(opaque);
// @ts-expect-error an object without declared keys may trigger async key mapping
const opaqueKeys: Record<string, never> = mapKeys(async (key) => key)(opaque);
// @ts-expect-error a string-valued getter cannot supply numeric amounts
sequences.sumBy(get("price"))([{ price: "2" }]);
// @ts-expect-error the getter must also be checked in a pipeline
pipe([{ price: "2" }], sequences.sumBy(get("price")));
const priceRows = [{ price: Promise.resolve(2) }] as const;
const highPrice: Promise<{ price: Promise<number> } | undefined> =
  sequences.maxBy("price")(priceRows);
const totalPrice: Promise<number> = sequences.sumBy(get("price"))(priceRows);
const emptyMatch: undefined = findLast(incAsync)([]);
const emptyMin: undefined = minBy(incAsync)([]);
const emptyMax: undefined = sequences.maxBy(incAsync)([]);
// @ts-expect-error pop changes the length of a mutable array
const staleLength: 2 = pipe([1, 2], (values) => {
  values.pop();
  return values.length;
});
pipe([1, 2], (values) => {
  values.length = 0;
  return values;
});
const pendingMax: Promise<PendingKey | undefined> | undefined = sequences.maxBy(
  get("id")
)(pendingRows);
const asyncKeysCount: Promise<number> | 0 = sequences.count(incAsync)(opaque);
const dynamicMatch: Promise<number | undefined> | undefined =
  findLast(incAsync)(maybeEmpty);
const nestedPrice: number = pipe(
  [{ order: { price: 2 } }],
  sequences.sumBy(get("order.price"))
);
const asyncPrice: Promise<number> = pipe(
  priceRows,
  sequences.sumBy(get("price"))
);
const tupleLength: 2 = pipe([1, 2] as const, (values) => values.length);
declare const optionalPrices: { price?: number | null }[];
const defaultTotal: number = pipe(
  optionalPrices,
  sequences.sumBy(get("price", 0))
);
// @ts-expect-error a fallback cannot make string prices numeric
sequences.sumBy(get("price", 0))([{ price: "2" }]);
