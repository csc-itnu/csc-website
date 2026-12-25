/*
 * The hidden hunt: three flags, found the way real ones are. Everything stays
 * in this browser.
 */
export const FLAGS = {
  files: "csc{h1dd3n_f1l3s}",
  robots: "csc{r0b0ts_t3ll_s3cr3ts}",
  source: "csc{v13w_s0urc3}",
} as const;
export type FlagId = keyof typeof FLAGS;
export const FLAG_IDS = Object.keys(FLAGS) as FlagId[];
