import { tapEffect } from "./tapEffect.js";
import { when } from "./when.js";

export const tapIf = (test, effect) => when(test, tapEffect(effect));
