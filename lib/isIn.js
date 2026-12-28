import { includes } from "./includes.js";

export const isIn = (value) => (item) => includes(item)(value);
