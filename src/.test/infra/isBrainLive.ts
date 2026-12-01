import { ConstraintError } from 'helpful-errors';

/**
 * .what = true only when a human or a job names the live-brain tier: `BRAIN_LIVE=true`
 * .why = a live-brain test bills a real model call and rides a vendor's model catalog, so it
 *   runs only when targeted, never on every ci push (bulletin live-brain-tests-three-tiers).
 *   a default run needs no ANTHROPIC_API_KEY and no OPENROUTER_API_KEY on the box.
 *
 * .note = a declared opt-in, not a resource probe: it never reads a key. a test that runs under
 *   the flag and lacks its credential still fails loud (`rule.require.failfast`).
 * .note = any value other than `true` or unset fails loud, so a typo never reads as a green run.
 * .note = target it:
 *   `BRAIN_LIVE=true rhx git.repo.test --what integration --mode apply --scope genBrainAtom`
 */
export const isBrainLive = (): boolean => {
  const value = process.env.BRAIN_LIVE;
  if (value === undefined || value === '') return false;
  if (value === 'true') return true;
  throw new ConstraintError('BRAIN_LIVE must be `true` or unset', {
    value,
    hint: 'set BRAIN_LIVE=true to run the live-brain tier, or unset it to skip that tier',
  });
};
