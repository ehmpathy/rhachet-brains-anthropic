import { isBrainLive } from './isBrainLive';

/**
 * .what = a describe that runs only under `BRAIN_LIVE=true`, and skips by name otherwise
 * .why = for a suite whose every case calls a live brain api. the default run reports each case
 *   as skipped, so the tier stays visible and one flag away (bulletin live-brain-tests-three-tiers)
 *
 * .note = the name is passed through unchanged, so snapshot keys hold across live and default runs
 * .note = the body registers at collection even when skipped. it must do no i/o and read no
 *   credential at collection; put a key check in a `beforeAll` or a `useThen`
 * .note = for a suite that mixes live and non-live cases, gate each live block with
 *   `given.runIf(isBrainLive())` instead
 */
export const describeBrainLive = (name: string, fn: () => void): void =>
  isBrainLive() ? describe(name, fn) : describe.skip(name, fn);
