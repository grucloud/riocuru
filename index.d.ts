type Fn = (...args: any[]) => any;
type Maybe<T> = T | PromiseLike<T>;
type AsyncResult<R, T> = R extends PromiseLike<unknown>
  ? Promise<Awaited<T>>
  : T;
type Compatible<A, S extends Fn[]> = S extends [
  infer Head extends Fn,
  ...infer Tail extends Fn[]
]
  ? Head extends (input: Awaited<A>) => any
    ? Compatible<ReturnType<Head>, Tail>
    : never
  : unknown;
type Step<A, B> = (input: Awaited<A>) => B;
type Out<T extends unknown[], R> = Extract<
  T[number],
  PromiseLike<unknown>
> extends never
  ? R
  : Promise<Awaited<R>>;
type Path = PropertyKey | readonly PropertyKey[];
type Resolve<F> = F extends Fn ? ReturnType<F> : F;
type End<F extends Fn[], R> = F extends [
  infer Head extends Fn,
  ...infer Tail extends Fn[]
]
  ? End<
      Tail,
      AsyncResult<
        R,
        Head extends typeof identity ? Awaited<R> : ReturnType<Head>
      >
    >
  : R;
type Shape<S> = { [K in keyof S]: Awaited<Resolve<S[K]>> };
type Fan<S> = Out<[Resolve<S[keyof S]>], Shape<S>>;
type ElementOf<T> = T extends Map<any, infer V>
  ? V
  : T extends AsyncIterable<infer V> | Iterable<infer V>
  ? V
  : T[keyof T];
type Mapped<C, R> = C extends ReadonlyArray<any>
  ? R[]
  : C extends Map<infer K, any>
  ? Map<K, R>
  : C extends Set<any>
  ? Set<R>
  : C extends string
  ? string
  : C extends ArrayBufferView
  ? C
  : C extends Iterable<any> | AsyncIterable<any>
  ? R[]
  : { [K in keyof C]: R };
type Collection<C, R, T> = C extends AsyncIterable<any>
  ? Promise<T>
  : AsyncResult<R, T>;
// Synchronous collections only suspend if the callback runs and returns a promise.
type OnItems<C, R, T, Empty> = C extends AsyncIterable<any>
  ? Promise<T>
  : C extends readonly never[] | ""
  ? Empty
  : C extends readonly [unknown, ...unknown[]]
  ? AsyncResult<R, T>
  : AsyncResult<R, T> | Empty;
type Mapper<T, R> = (value: T, key: any, source: any) => R;
type Input<T> =
  | Iterable<T>
  | AsyncIterable<T>
  | Map<any, T>
  | Record<string, T>;
declare const lazyBrand: unique symbol;
/** A synchronous, single-use iterator opted in to Riocuru lazy stages. */
export interface LazyIterator<T> extends IteratorObject<T, unknown, unknown> {
  readonly [lazyBrand]: true;
}
export function lazy<T>(source: Iterable<T> | Iterator<T>): LazyIterator<T>;
declare const lazyAsyncBrand: unique symbol;
/** An asynchronous, single-use iterator opted in to Riocuru lazy stages. */
export interface LazyAsyncIterator<T>
  extends AsyncIterableIterator<T, undefined, unknown> {
  readonly [lazyAsyncBrand]: true;
}
export function lazyAsync<T>(
  source: AsyncIterable<T> | Iterable<T> | AsyncIterator<T> | Iterator<T>
): LazyAsyncIterator<Awaited<T>>;
/** V for each item of a lazy source, or else E */
type Lazily<C, V, E> = C extends LazyIterator<any>
  ? LazyIterator<V>
  : C extends LazyAsyncIterator<any>
  ? LazyAsyncIterator<Awaited<V>>
  : E;
type NotLazy = { readonly [lazyBrand]?: never };
type IsAny<T> = 0 extends 1 & T ? true : false;
type CanBePromise<R> = IsAny<R> extends true
  ? false
  : [Extract<R, PromiseLike<any>>] extends [never]
  ? false
  : true;
/** The collections of a stage: a callback which can return a promise does not take a lazy iterator. */
type StageInput<T, R> = CanBePromise<R> extends true
  ? Input<T> & NotLazy
  : Input<T>;
type LazyMapStage<T, R> = <C extends StageInput<T, R>>(
  collection: C
) => Lazily<C, R, Collection<C, R, Mapped<C, Awaited<R>>>>;
type MapStage<T, R> = <C extends Input<T>>(
  collection: C
) => Collection<C, R, Mapped<C, Awaited<R>>>;
type FilterStage<T, R> = <C extends StageInput<T, R>>(
  collection: C
) => C extends LazyIterator<infer V>
  ? LazyIterator<V>
  : C extends LazyAsyncIterator<infer V>
  ? LazyAsyncIterator<V>
  : Collection<
      C,
      R,
      C extends IterableIterator<any> | AsyncIterable<any> ? T[] : C
    >;

type Memoized<F extends Fn, K> = F & {
  readonly cache: Map<K, ReturnType<F>>;
};

/** Cache by the first argument, or by a synchronous resolver's return value. */
export function memoize(options?: {
  resolver?: undefined;
}): <F extends Fn>(fn: F) => Memoized<F, Parameters<F>[0]>;
export function memoize<R extends Fn>(options: {
  resolver: R;
}): <F extends Fn>(
  fn: F &
    (R extends (this: ThisParameterType<F>, ...args: Parameters<F>) => unknown
      ? unknown
      : never)
) => Memoized<F, ReturnType<R>>;

export function identity<T>(x: T): T;
export function noop(...args: unknown[]): void;
export function reject(error?: unknown): Promise<never>;
export function isFunction(x: unknown): x is Fn;
export function isNil(x: unknown): x is null | undefined;
export function isObject(x: unknown): x is object;
export function isPlainObject(x: unknown): x is Record<string, unknown>;
export function isString(x: unknown): x is string | String;
export function pipe<A extends unknown[], B>(
  f: (...args: A) => B
): (...args: A) => B;
export function pipe<A extends unknown[], B, C>(
  f: (...args: A) => B,
  g: Step<B, C>
): (...args: A) => Out<[B], C>;
export function pipe<A extends unknown[], B, C, D>(
  f: (...args: A) => B,
  g: Step<B, C>,
  h: Step<C, D>
): (...args: A) => Out<[B, C], D>;
export function pipe<F extends Fn, S extends Fn[]>(
  f: F,
  ...stages: S & Compatible<ReturnType<F>, S>
): (...args: Parameters<F>) => End<S, ReturnType<F>>;
type PipeOut<T extends unknown[], R> = T extends [infer Head, ...infer Tail]
  ? AsyncResult<Head, PipeOut<Tail, R>>
  : R;
export function pipe<A extends number, B>(value: A, f: Step<A, B>): Out<[A], B>;
export function pipe<A, B>(value: A, f: Step<A, B>): Out<[A], B>;
export function pipe<A extends number, B, C>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>
): PipeOut<[A, B], C>;
export function pipe<A, B, C>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>
): PipeOut<[A, B], C>;
export function pipe<A extends number, B, C, D>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>
): PipeOut<[A, B, C], D>;
export function pipe<A, B, C, D>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>
): PipeOut<[A, B, C], D>;
export function pipe<A extends number, B, C, D, E>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>,
  i: Step<D, E>
): PipeOut<[A, B, C, D], E>;
export function pipe<A, B, C, D, E>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>,
  i: Step<D, E>
): PipeOut<[A, B, C, D], E>;
export function pipe<A extends number, B, C, D, E, F>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>,
  i: Step<D, E>,
  j: Step<E, F>
): PipeOut<[A, B, C, D, E], F>;
export function pipe<A, B, C, D, E, F>(
  value: A,
  f: Step<A, B>,
  g: Step<B, C>,
  h: Step<C, D>,
  i: Step<D, E>,
  j: Step<E, F>
): PipeOut<[A, B, C, D, E], F>;
export function pipe<N extends number, B, C, S extends [Fn, ...Fn[]]>(
  value: N,
  first: Step<N, B>,
  second: Step<B, C>,
  ...stages: S & Compatible<C, S>
): End<S, PipeOut<[B], C>>;
export function pipe<A, S extends [Fn, Fn, ...Fn[]]>(
  value: A,
  ...stages: S & Compatible<A, S>
): End<S, A>;
type Reverse<S extends Fn[]> = S extends [
  infer F extends Fn,
  ...infer Rest extends Fn[]
]
  ? [...Reverse<Rest>, F]
  : [];
export function compose<S extends Fn[], F extends Fn>(
  ...stages: [...S, F] & Compatible<ReturnType<F>, Reverse<S>>
): (...args: Parameters<F>) => End<Reverse<S>, ReturnType<F>>;
interface Tap {
  <T = any, R = unknown>(effect: (value: T, ...args: any[]) => R): <
    X extends T
  >(
    value: X,
    ...args: any[]
  ) => AsyncResult<R, X>;
  if<P extends Fn, F extends Fn>(
    test: P,
    effect: F
  ): <T>(value: T) => Out<[ReturnType<P>, ReturnType<F>], T> | T;
}
export const tap: Tap;
export function when<P extends Fn, F>(
  test: P,
  fn: F
): <T>(value: T, ...args: any[]) => AsyncResult<ReturnType<P>, T | Resolve<F>>;
export const unless: typeof when;
export function not<F extends Fn>(
  test: F
): (...args: Parameters<F>) => AsyncResult<ReturnType<F>, boolean>;
export function not(test: unknown): (...args: any[]) => boolean;
type Cases<S extends unknown[]> = S extends [infer F]
  ? Resolve<F>
  : S extends [infer P, infer F, ...infer Rest]
  ? AsyncResult<Resolve<P>, Resolve<F> | Cases<Rest>>
  : never;
type Odd<S extends unknown[]> = S extends [unknown]
  ? S
  : S extends [unknown, unknown, ...infer Rest]
  ? Odd<Rest>
  : never;
export function switchCase<const S extends unknown[]>(
  ...cases: S &
    (S extends [readonly unknown[]]
      ? never
      : Odd<S> extends never
      ? never
      : unknown)
): (...args: any[]) => Cases<S>;
type Recovered<R, C> = [R] extends [never] ? C : AsyncResult<R, R | C>;
export function tryCatch<F extends Fn, C extends Fn, Cleanup = void>(
  attempt: F,
  recover: C,
  finalize?: (...args: Parameters<F>) => Cleanup
): (
  ...args: Parameters<F>
) => AsyncResult<Cleanup, Recovered<ReturnType<F>, ReturnType<C>>>;
export function tryCatch<F extends Fn, Cleanup>(
  attempt: F,
  recover: undefined,
  finalize: (...args: Parameters<F>) => Cleanup
): (...args: Parameters<F>) => AsyncResult<Cleanup, ReturnType<F>>;
export function and<T extends readonly unknown[]>(
  ...tests: T
): (...args: any[]) => AsyncResult<Resolve<T[number]>, boolean>;
export const or: typeof and;
interface Compare {
  <T>(value: T): (input: any) => AsyncResult<Resolve<T>, boolean>;
  <L, R>(left: L, right: R): (
    ...args: any[]
  ) => Out<[Resolve<L>, Resolve<R>], boolean>;
}
export const eq: Compare, gt: Compare, gte: Compare, lt: Compare, lte: Compare;
export function callProp<K extends PropertyKey>(
  key: K,
  ...args: any[]
): <T extends Record<K, Fn>>(value: T) => ReturnType<T[K]>;
export function applyTo(): <R>(fn: (value: undefined) => R) => R;
export function applyTo<T>(value: T): <R>(fn: (value: T) => R) => R;
export function objOf<K extends PropertyKey>(
  key: K
): <T>(value: T) => Record<K, T>;
export function trace<F extends Fn>(resolver: F): F;
export function trace<T>(value: T, ...args: unknown[]): T;
type At<T, K> = K extends keyof T
  ? T[K]
  : K extends `${infer Head}.${infer Tail}`
  ? Head extends keyof T
    ? At<T[Head], Tail>
    : unknown
  : K extends readonly [infer Head]
  ? At<T, Head>
  : K extends readonly [infer Head, ...infer Tail]
  ? At<At<T, Head>, Tail>
  : unknown;
// Preserve a getter's path until a later stage supplies its input type.
declare const getterPath: unique symbol;
type Getter<P extends Path, D> = {
  <T>(obj: T): At<T, P> | Resolve<D>;
  readonly [getterPath]: [P, D];
};
export function get<P extends Path, D = never>(
  path: P,
  fallback?: D
): Getter<P, D>;
export function set<P extends Path, V>(
  path: P,
  value: V
): <T>(
  obj: T
) => AsyncResult<
  Resolve<V>,
  P extends PropertyKey ? Omit<T, P> & Record<P, Awaited<Resolve<V>>> : T
>;
type PickPath<P> = P extends `${infer Prefix}[]` ? PickPath<Prefix> : P;
export function pick(): (obj: unknown) => {};
export function pick<K extends PropertyKey>(
  ...keys: (K | readonly K[])[]
): <T>(obj: T) => PickPaths<T, PickPath<K>>;
export function pick(paths: readonly Path[]): <T>(obj: T) => Partial<T>;
type PickPaths<T, P> = T extends readonly unknown[]
  ? { [K in keyof T]: PickPaths<T[K], ItemPaths<P>> }
  : T extends object
  ? {
      [K in keyof T as K extends P
        ? K
        : [ChildPaths<P, K>] extends [never]
        ? never
        : K]: K extends P ? T[K] : PickPaths<T[K], ChildPaths<P, K>>;
    }
  : {};
type ChildPaths<P, K> = K extends string
  ? P extends `${K}.${infer Rest}`
    ? Rest
    : P extends `${K}[]${infer Rest}`
    ? `[]${Rest}`
    : never
  : never;
type ItemPaths<P> = P extends `[].${infer Rest}`
  ? Rest
  : P extends `[][]${infer Rest}`
  ? `[]${Rest}`
  : never;
type OmitPaths<T, P> = [P] extends [never]
  ? T
  : T extends readonly unknown[]
  ? { [K in keyof T]: OmitPaths<T[K], ItemPaths<P>> }
  : T extends object
  ? {
      [K in keyof T as K extends P ? never : K]: OmitPaths<
        T[K],
        ChildPaths<P, K>
      >;
    }
  : T;
export function omit<K extends PropertyKey>(
  ...keys: (K | readonly K[])[]
): <T>(obj: T) => OmitPaths<T, K>;
export function omit(paths: readonly Path[]): <T>(obj: T) => Partial<T>;
export function defaultsDeep<D>(defaults: D): <T>(obj: T) => T & D;
type MergeValue<A, B, R> = B extends undefined
  ? A
  : B extends readonly (infer U)[]
  ? Array<U | (A extends readonly (infer V)[] ? V : never) | R>
  : B extends Record<string, unknown>
  ? Omit<A, keyof B> & {
      [K in keyof B]:
        | R
        | MergeValue<K extends keyof A ? A[K] : undefined, B[K], R>;
    }
  : B;
type MergeSources<T, S, R> = S extends readonly [infer Head, ...infer Tail]
  ? MergeSources<MergeValue<T, Head, R>, Tail, R>
  : T;

/** Merge sources in order. Returning undefined delegates to the default merge. */
export function mergeWith<R>(options: {
  customizer: (
    current: any,
    incoming: any,
    key: string,
    target: any,
    source: any,
    stack: ReadonlyMap<object, object>
  ) => R;
}): {
  <T extends object, S extends readonly object[]>(
    inputs: readonly [T, ...S]
  ): AsyncResult<R, MergeSources<T, S, Exclude<Awaited<R>, void>>>;
  <T extends object>(inputs: readonly T[]): AsyncResult<R, T>;
};

export function keys<T>(
  value: T
): Array<
  T extends Map<infer K, any> | Set<infer K>
    ? K
    : T extends any[]
    ? number
    : string
>;
export function values<T>(value: T): ElementOf<T>[];
type MatchingLeaf<T, Name, Key> = Name extends undefined
  ? T
  : [Name & Key] extends [never]
  ? never
  : T;
type LeafValues<
  T,
  Name = undefined,
  Key = undefined,
  Seen = never
> = unknown extends T
  ? unknown
  : T extends Seen
  ? never
  : T extends AtomicObject
  ? MatchingLeaf<T, Name, Key>
  : T extends readonly (infer Item)[]
  ? LeafValues<Item, Name, undefined, Seen | T>
  : T extends object
  ? {
      [K in keyof T]-?: K extends string | number
        ? LeafValues<T[K], Name, `${K}`, Seen | T>
        : never;
    }[keyof T]
  : MatchingLeaf<T, Name, Key>;
export namespace values {
  function deep(): <T>(input: T) => LeafValues<T>[];
}
export namespace pluck {
  function deep<K extends string>(name: K): <T>(input: T) => LeafValues<T, K>[];
}
export function has(key: unknown): (container: any) => boolean;
export const includes: typeof has, isIn: typeof has;
export function size(value: unknown): number;
export function isEmpty(value: unknown): boolean;
export function first<T>(
  value:
    | IteratorObject<T, unknown, unknown>
    | IterableIterator<T>
    | ArrayLike<T>
): T | undefined;
// The last overload is the one of a pipe
export function first<
  C extends
    | AsyncIterable<any>
    | IteratorObject<any, unknown, unknown>
    | IterableIterator<any>
    | ArrayLike<any>
>(
  value: C
): C extends AsyncIterable<infer T>
  ? Promise<T | undefined>
  : C extends ArrayLike<infer T>
  ? T | undefined
  : C extends Iterable<infer T>
  ? T | undefined
  : never;
export function last<T>(value: ArrayLike<T>): T | undefined;
export function append<T>(item: T): {
  <U>(value: U[]): Array<U | (T extends (infer V)[] ? V : T)>;
  (value: unknown): string;
};
export const prepend: typeof append;
export function uniq<T>(value: Iterable<T>): T[];
export function isDeepEqual(value: unknown): (other: unknown) => boolean;
interface MapOp {
  deep<R>(
    fn: (value: unknown, key: string, parent: Record<string, unknown>) => R
  ): <T>(
    input: T
  ) => DeepMapped<T, Awaited<R>> | AsyncResult<R, DeepMapped<T, Awaited<R>>>;
  <T, R>(fn: Mapper<T, R>): LazyMapStage<T, R>;
  series<T, R>(fn: Mapper<T, R>): MapStage<T, R>;
  pool<T, R>(limit: number, fn: Mapper<T, R>): MapStage<T, R>;
  call<C, T, R>(
    fn: (this: C, value: T, key: any, source: any) => R,
    context: C
  ): LazyMapStage<T, R>;
  entries<K, V, R extends Maybe<readonly [any, any]>>(
    fn: (pair: [K, V]) => R
  ): <C extends Map<K, V> | Record<string, V>>(
    collection: C
  ) => AsyncResult<
    R,
    C extends Map<any, any>
      ? Map<Awaited<R>[0], Awaited<R>[1]>
      : Record<string, Awaited<R>[1]>
  >;
}
export const map: MapOp;
export function filter<T, R>(test: Mapper<T, R>): FilterStage<T, R>;
type AtomicObject =
  | Fn
  | Date
  | RegExp
  | PromiseLike<unknown>
  | ReadonlyMap<any, any>
  | ReadonlySet<any>;
type DeepMapped<T, R, Leaf = T> = T extends AtomicObject
  ? Leaf
  : T extends readonly unknown[]
  ? { [K in keyof T]: DeepMapped<T[K], R> }
  : T extends object
  ? { [K in keyof T]: DeepMapped<T[K], R, R> }
  : Leaf;
type DeepFiltered<T> = T extends AtomicObject
  ? T
  : T extends readonly unknown[]
  ? { [K in keyof T]: DeepFiltered<T[K]> }
  : T extends object
  ? { [K in keyof T]?: DeepFiltered<T[K]> }
  : T;
export namespace filter {
  function deep<R>(
    test: (value: unknown, key: string, parent: Record<string, unknown>) => R
  ): <T>(input: T) => DeepFiltered<T> | AsyncResult<R, DeepFiltered<T>>;
}
export const filterOut: typeof filter;
interface Each {
  <T, R>(fn: Mapper<T, R>): <C extends Input<T>>(
    collection: C
  ) => Collection<C, R, C>;
}
export const forEach: Each & { series: Each };
type Primitive = string | number | bigint | boolean | symbol | null | undefined;
type Settled = Primitive | (object & { readonly then?: undefined });
// The items which pluck reads from a lazy iterator: the end of the path cannot be a promise.
// A pipe only checks this type, whereas PluckInput checks the type that the path selects.
type Pluckable<P> =
  | Primitive
  | (object &
      (string extends P
        ? unknown
        : P extends readonly [infer Head]
        ? Pluckable<Head>
        : P extends readonly [infer Head extends PropertyKey, ...infer Tail]
        ? { readonly [K in Head]?: Pluckable<Tail> }
        : P extends `${infer Head}.${infer Tail}`
        ? { readonly [K in Head]?: Pluckable<Tail> }
        : P extends PropertyKey
        ? { readonly [K in P]?: Settled }
        : unknown));
type PluckInput<P extends Path, C> = C extends LazyIterator<infer T>
  ? CanBePromise<At<T, P>> extends true
    ? NotLazy
    : unknown
  : unknown;
// One signature: only the last overload counts in a pipe
export function pluck<const P extends Path>(
  path: P
): <
  C extends LazyIterator<Pluckable<P>> | LazyAsyncIterator<any> | readonly any[]
>(
  collection: C & PluckInput<P, C>
) => C extends LazyIterator<infer T>
  ? LazyIterator<At<T, P>>
  : C extends LazyAsyncIterator<infer T>
  ? LazyAsyncIterator<Awaited<At<T, P>>>
  : C extends readonly (infer T)[]
  ? CanBePromise<At<T, P>> extends true
    ? // An empty array has nothing to wait for
      Awaited<At<T, P>>[] | Promise<Awaited<At<T, P>>[]>
    : At<T, P>[]
  : never;
interface All {
  <S extends object>(shape: S): (...args: any[]) => Fan<S>;
}
export const all: All & { series: All };
export function assign<S extends object>(
  shape: S
): <T>(value: T) => AsyncResult<Fan<S>, Omit<T, keyof S> & Shape<S>>;
// A stage keeps the type of its rules, as a nested one depends on the type of its field
declare const evolveRules: unique symbol;
interface EvolveStage<S extends Record<string, Fn>> {
  <T extends { [K in keyof S]?: Parameters<S[K]>[0] } | null | undefined>(
    value: T
  ): EvolveResult<S, T>;
  readonly [evolveRules]: S;
}
type EvolveField<F, V> = F extends { readonly [evolveRules]: infer S }
  ? EvolveResult<S, V>
  : Resolve<F>;
type Evolved<S, T> = {
  [K in keyof T]: K extends keyof S ? Awaited<EvolveField<S[K], T[K]>> : T[K];
};
type AsyncRules<S, T> = {
  [K in keyof S & keyof T]-?: CanBePromise<EvolveField<S[K], T[K]>> extends true
    ? K
    : never;
}[keyof S & keyof T];
// Missing fields are skipped: with only optional ones, there can be nothing to wait for
type EvolveResult<S, T> = T extends object
  ? [AsyncRules<S, T>] extends [never]
    ? Evolved<S, T>
    : {} extends Pick<T, AsyncRules<S, T>>
    ? Evolved<S, T> | Promise<Evolved<S, T>>
    : Promise<Evolved<S, T>>
  : T;
/** Update each field from its own value. A missing field is skipped. */
export function evolve<S extends Record<string, (value: any) => any>>(
  rules: S
): EvolveStage<S>;
type Flat<V> = V extends readonly (infer E)[] ? E : V;
export function flatten<C>(
  value: C
): Collection<C, ElementOf<C>, Mapped<C, Flat<ElementOf<C>>>>;
// After lazyAsync, the items of an async iterable are added too
type FlatAsync<V> = V extends AsyncIterable<infer E> ? E : Flat<V>;
export function flatMap<T, R>(
  mapper: Mapper<T, R>
): <C extends StageInput<T, R>>(
  value: C
) => C extends LazyAsyncIterator<any>
  ? LazyAsyncIterator<Awaited<FlatAsync<Awaited<R>>>>
  : Lazily<C, Flat<R>, Collection<C, R, Mapped<C, Flat<Awaited<R>>>>>;
export function reduce<
  T,
  A,
  R extends Maybe<A>,
  I extends Maybe<A> | ((source: any) => Maybe<A>)
>(
  fn: (acc: A, item: T, key: any, source: any) => R,
  initial: I
): <C extends Input<T>>(value: C) => Collection<C, Out<[R, Resolve<I>], A>, A>;
export function reduce<T, R extends Maybe<T>>(
  fn: (acc: T, item: T, key: any, source: any) => R
): <C extends Input<T>>(value: C) => Collection<C, R, T | undefined>;
export const reduceRight: typeof reduce;
/** reduce which returns the accumulator of each item: scan(add, 0)([1, 2, 3]) is [1, 3, 6] */
export function scan<
  T,
  A,
  R extends Maybe<A>,
  I extends Maybe<A> | ((source: any) => Maybe<A>)
>(
  fn: (acc: A, item: T, key: any, source: any) => R,
  initial: I
): <C extends Input<T>>(
  value: C
) => Collection<C, Out<[R, Resolve<I>], A>, A[]>;
export function scan<T, R extends Maybe<T>>(
  fn: (acc: T, item: T, key: any, source: any) => R
): <C extends Input<T>>(value: C) => Collection<C, R, T[]>;
type Reducer = (accumulator: any, item: any, key?: any, source?: any) => any;
export type TransducerFn = (reducer: Reducer) => Reducer;
type Callback = (item: any, key: any, source: any) => unknown;
export const Transducer: {
  map(fn: Callback): TransducerFn;
  filter(test: Callback): TransducerFn;
  flatMap(fn: Callback): TransducerFn;
  forEach(fn: Callback): TransducerFn;
  passthrough: TransducerFn;
  tryCatch(
    transducer: TransducerFn,
    catcher: (error: any, item: any) => unknown
  ): TransducerFn;
};
type Transformed<A> = A extends string ? string : A;
// A promise when a callback or the initial value is asynchronous.
export function transform<A>(
  transducer: TransducerFn,
  initial: A | ((source: any) => A)
): (collection: any) => Maybe<Transformed<Awaited<A>>>;
/** Add numeric values, starting at zero. */
export function sum<C extends Input<number>>(
  items: C
): Collection<C, number, number>;

type TruthyValue<R> = Exclude<
  Awaited<R>,
  false | 0 | 0n | "" | null | undefined
>;
type FilterMapped<C, T> = C extends Iterable<any> | AsyncIterable<any>
  ? Mapped<C, T>
  : Partial<Mapped<C, T>>;
/** Map each value and keep only truthy results in input order. */
export function filterMap<T, R>(
  fn: Mapper<T, R>
): <C extends StageInput<T, R>>(
  source: C
) => Lazily<
  C,
  TruthyValue<R>,
  C extends readonly unknown[]
    ? OnItems<C, R, TruthyValue<R>[], []>
    : OnItems<
        C,
        R,
        FilterMapped<C, TruthyValue<R>>,
        FilterMapped<C, TruthyValue<R>>
      >
>;

/** Transform keys without changing values. Later entries win on collision. */
export function mapKeys<K = string, V = unknown, R = string>(
  fn: (key: K, value: V, source: any) => R
): <C extends Map<K, V> | (string extends K ? Record<string, V> : never)>(
  source: C
) => OnItems<
  C,
  R,
  C extends Map<any, infer Item>
    ? Map<Awaited<R>, Item>
    : Record<Extract<Awaited<R>, PropertyKey>, C[keyof C]>,
  C extends Map<any, any> ? Map<never, never> : Record<string, never>
>;

export function find<T, R>(
  test: Mapper<T, R>
): <C extends Input<T>>(value: C) => Collection<C, R, ElementOf<C> | undefined>;
export function findLast<T, R>(
  test: Mapper<T, R>
): <const C extends Input<T>>(
  source: C
) => OnItems<C, R, ElementOf<C> | undefined, undefined>;
type LastKey<C> = C extends Map<infer K, any>
  ? K | -1
  : C extends Set<infer T>
  ? T | -1
  : C extends Iterable<any> | AsyncIterable<any>
  ? number
  : string | -1;
export function findLastIndex<T, R>(
  test: Mapper<T, R>
): <const C extends Input<T>>(source: C) => OnItems<C, R, LastKey<C>, -1>;
export function findIndex<T, R>(
  test: Mapper<T, R>
): (value: T[]) => AsyncResult<R, number>;
export function some<T, R>(
  test: Mapper<T, R>
): <C extends Input<T>>(value: C) => Collection<C, R, boolean>;
export const every: typeof some;
export function groupBy<T, R>(
  by: (item: T) => R
): <C extends Input<T>>(value: C) => Collection<C, R, Map<Awaited<R>, T[]>>;
export function groupBy<P extends Path>(
  by: P
): <C>(
  value: C
) => Collection<C, unknown, Map<At<ElementOf<C>, P>, ElementOf<C>[]>>;
export const maxBy: typeof minBy;
export function differenceWith<T, R>(
  compare: (a: T, b: T) => R,
  universe: T[]
): (excluded: T[]) => AsyncResult<R, T[]>;
export function unionWith<T, R>(
  compare: (a: T, b: T) => R
): (arrays: T[][]) => AsyncResult<R, T[]>;

type KeyedMap<C, K, V> = Collection<C, K, Map<Awaited<K>, V>>;
export function indexBy<P extends Path, D = never>(
  by: P | Getter<P, D>
): <C extends Input<unknown>>(
  source: C
) => KeyedMap<C, At<ElementOf<C>, P> | Resolve<D>, ElementOf<C>>;
export function indexBy<T, R>(
  by: (item: T) => R
): <C extends Input<T>>(source: C) => KeyedMap<C, R, ElementOf<C>>;
export function countBy<P extends Path, D = never>(
  by: P | Getter<P, D>
): <C extends Input<unknown>>(
  source: C
) => KeyedMap<C, At<ElementOf<C>, P> | Resolve<D>, number>;
export function countBy<T, R>(
  by: (item: T) => R
): <C extends Input<T>>(source: C) => KeyedMap<C, R, number>;

interface SelectItems {
  <P extends Path, D = never>(by: P | Getter<P, D>): <C extends Input<unknown>>(
    source: C
  ) => Collection<C, At<ElementOf<C>, P> | Resolve<D>, ElementOf<C>[]>;
  <T, R>(by: (item: T) => R): <C extends Input<T>>(
    source: C
  ) => Collection<C, R, ElementOf<C>[]>;
}
type CompareNames = (left: string, right: string) => number;
interface SortKeys {
  <T>(input: T): T;
  with(compare: CompareNames): <T>(input: T) => T;
  deep(options?: {
    exclude?: readonly (string | symbol)[];
    compare?: CompareNames;
  }): <T>(input: T) => T;
}
export const sortKeys: SortKeys;
type Sortable<T> =
  | readonly T[]
  | (ArrayBufferView & ArrayLike<T> & { toSorted(): ArrayBufferView });
type Sorted<C> = C extends readonly (infer U)[]
  ? U[]
  : C extends { toSorted(): infer R }
  ? R
  : never;
type CompareItems<T> = (left: T, right: T) => number;
/** A reversed copy. */
export function reverse<C extends Sortable<unknown>>(items: C): Sorted<C>;
/** A sorted copy using the native default order or a synchronous comparator. */
export function sort<C extends Sortable<unknown>>(
  compare: CompareItems<C[number]>
): (items: C) => Sorted<C>;
export function sort<T = unknown>(
  compare?: CompareItems<T>
): <C extends Sortable<T>>(items: C) => Sorted<C>;
export const sortBy: SelectItems, uniqBy: SelectItems;
export function minBy<P extends Path, D = never>(
  by: P | Getter<P, D>
): <const C extends Input<unknown>>(
  source: C
) => OnItems<
  C,
  At<ElementOf<C>, P> | Resolve<D>,
  ElementOf<C> | undefined,
  undefined
>;
export function minBy<T, R>(
  by: (item: T) => R
): <const C extends Input<T>>(
  source: C
) => OnItems<C, R, ElementOf<C> | undefined, undefined>;
/** Pair corresponding items up to the length of the shorter array. */
export function zip<L>(
  left: readonly L[]
): <R>(right: readonly R[]) => [L, R][];
/** Overlapping [previous, current] pairs in input order. */
export function pairwise<T>(items: readonly T[]): [T, T][];
export function partition<P extends Path, D = never>(
  test: Getter<P, D>
): <C extends Input<unknown>>(
  source: C
) => Collection<
  C,
  At<ElementOf<C>, P> | Resolve<D>,
  [ElementOf<C>[], ElementOf<C>[]]
>;
export function partition<T, R>(
  test: Mapper<T, R>
): <C extends Input<T>>(
  source: C
) => Collection<C, R, [ElementOf<C>[], ElementOf<C>[]]>;
export function intersectionWith<T, R>(
  compare: (left: T, right: T) => R
): <U extends T>(arrays: readonly (readonly U[])[]) => AsyncResult<R, U[]>;

export function at(
  index: number
): <
  V extends
    | string
    | readonly unknown[]
    | (ArrayLike<number> & { at(index: number): number | undefined })
>(
  value: V
) => V extends string
  ? string | undefined
  : V extends readonly (infer T)[]
  ? T | undefined
  : number | undefined;
export function endsWith(
  suffix: string,
  endPosition?: number
): (value: string) => boolean;
export function indexOf<T>(
  item: T,
  fromIndex?: number
): (value: { indexOf(item: T, fromIndex?: number): number }) => number;
export function join(separator?: string): (value: readonly unknown[]) => string;
export function match(
  pattern: string | RegExp
): (value: string) => RegExpMatchArray | null;
export function matchAll(
  pattern: string | RegExp
): (value: string) => RegExpExecArray[];
export function replace(
  pattern: string | RegExp,
  replacement: string | ((substring: string, ...args: any[]) => string)
): (value: string) => string;
export function replaceAll(
  pattern: string | RegExp,
  replacement: string | ((substring: string, ...args: any[]) => string)
): (value: string) => string;
export function slice(
  start?: number,
  end?: number
): <
  V extends
    | string
    | readonly unknown[]
    | (ArrayBufferView & { slice(start?: number, end?: number): any })
>(
  value: V
) => V extends string ? string : V extends readonly (infer T)[] ? T[] : V;
export function split(
  separator: string | RegExp,
  limit?: number
): (value: string) => string[];
export function padStart(
  length: number,
  fill?: string
): (value: string) => string;
export const padEnd: typeof padStart;
export function repeat(count: number): (value: string) => string;
export function startsWith(
  prefix: string,
  position?: number
): (value: string) => boolean;
export function toLowerCase(value: string): string;
export function toUpperCase(value: string): string;
type TimesResult<N extends number, R> = N extends 0
  ? []
  : AsyncResult<R, Awaited<R>[]> | (number extends N ? [] : never);
/** Generate results in index order, awaiting pending results together. */
export function times<R>(
  fn: (index: number) => R
): <N extends number>(count: N) => TimesResult<N, R>;
export function times<N extends number, R>(
  count: N,
  fn: (index: number) => R
): TimesResult<N, R>;
export function trim(value: string): string;

type SequenceInput =
  | string
  | readonly unknown[]
  | IterableIterator<unknown>
  | LazyAsyncIterator<unknown>
  | (ArrayBufferView & { slice(start?: number, end?: number): any });
type SequenceResult<V> = V extends string
  ? string
  : V extends LazyIterator<infer T>
  ? LazyIterator<T>
  : V extends LazyAsyncIterator<infer T>
  ? LazyAsyncIterator<T>
  : V extends IterableIterator<infer T>
  ? IteratorObject<T, undefined, unknown>
  : V extends readonly (infer T)[]
  ? T[]
  : V;
export function take(
  count: number
): <V extends SequenceInput>(value: V) => SequenceResult<V>;
export const drop: typeof take;
type TailInput =
  | string
  | readonly unknown[]
  | (ArrayBufferView & { slice(start?: number, end?: number): any });
export function takeLast(
  count: number
): <V extends TailInput>(source: V) => SequenceResult<V>;
export const dropLast: typeof takeLast;

/** Count truthy matches in order, awaiting each predicate as needed. */
export function count<T, R>(
  test: Mapper<T, R>
): <const C extends Input<T>>(items: C) => OnItems<C, R, number, 0>;
/** Smallest number, or Infinity for empty or missing input. */
export function min<C extends Input<number>>(
  items: C
): Collection<C, number, number>;
/** Largest number, or -Infinity for empty or missing input. */
export function max<C extends Input<number>>(
  items: C
): Collection<C, number, number>;
/** Split on LF or CRLF, preserving empty lines. */
export function lines(text: string): string[];
/** Integers from start up to, but excluding, end. */
export function range(start: number, end: number): number[];
export function range(start: number): (end: number) => number[];
/** Search backwards from the given index or the end. */
export function lastIndexOf<T>(
  item: T,
  fromIndex?: number
): (value: { lastIndexOf(item: T, fromIndex?: number): number }) => number;

type Retained<C, V> = Lazily<C, V, Collection<C, boolean, FilterMapped<C, V>>>;
type NonFalsy<T> = Exclude<T, false | 0 | 0n | "" | null | undefined>;
/** Keep truthy values, preserving the collection kind. */
export function compact<C extends Input<any>>(
  items: C
): Retained<C, NonFalsy<ElementOf<C>>>;
/** Remove values present in excluded, keeping input order and duplicates. */
export function difference(
  excluded:
    | readonly unknown[]
    | string
    | ReadonlyMap<any, unknown>
    | ReadonlySet<unknown>
    | Record<string, unknown>
    | ArrayBufferView
): <C extends Input<any>>(items: C) => Retained<C, ElementOf<C>>;
/** Keep values present in allowed, keeping input order and duplicates. */
export const intersection: typeof difference;
export const excludes: typeof includes;
export function none<T, R>(
  test: Mapper<T, R>
): <const C extends Input<T>>(items: C) => OnItems<C, R, boolean, true>;
export const isNotEmpty: typeof isEmpty;
export function clamp(lower: number, upper: number): (value: number) => number;
type SelectedAmount<C, P, D> = [D] extends [never]
  ? At<ElementOf<C>, P>
  : NonNullable<At<ElementOf<C>, P>> | Resolve<D>;
export function sumBy<P extends Path, D = never>(
  select: Getter<P, D>
): <const C extends Input<unknown>>(
  items: C &
    ([SelectedAmount<C, P, D>] extends [Maybe<number>] ? unknown : never)
) => OnItems<C, SelectedAmount<C, P, D>, number, 0>;
export function sumBy<T, R extends Maybe<number>>(
  select: Mapper<T, R>
): <const C extends Input<T>>(items: C) => OnItems<C, R, number, 0>;
export function chunk(
  size: number
): <C extends string | readonly unknown[]>(
  items: C
) => C extends string ? string[] : ElementOf<C>[][];
