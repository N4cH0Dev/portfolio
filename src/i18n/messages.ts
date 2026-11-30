import type en from "../messages/en.json";
import type es from "../messages/es.json";

/** Source-of-truth shape for translations (Spanish is the reference). */
export type Messages = typeof es;

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Assert<T extends true> = T;

/**
 * Compile-time parity check: `tsc` fails if `en.json` and `es.json` ever
 * drift apart (a missing or extra key on either side).
 */
export type MessagesParity = Assert<Equal<typeof en, Messages>>;
