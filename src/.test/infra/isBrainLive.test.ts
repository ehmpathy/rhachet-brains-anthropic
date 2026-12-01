import { ConstraintError, getError } from 'helpful-errors';

import { isBrainLive } from './isBrainLive';

/**
 * .what = clamps the one reader of the live-brain tier flag
 * .why = the default tier must skip every live call, the named flag must run them, and a typo
 *   must never read as a green default run (bulletin live-brain-tests-three-tiers)
 */
const TEST_CASES = [
  { description: 'unset → the default tier, no live calls', given: undefined, expect: false },
  { description: 'empty → the default tier, no live calls', given: '', expect: false },
  { description: '`true` → the live-brain tier', given: 'true', expect: true },
] as const;

describe('isBrainLive', () => {
  const valuePrior = process.env.BRAIN_LIVE;

  // .note = deliberate mutation of process.env, scoped to this file and restored after each case
  afterEach(() => {
    if (valuePrior === undefined) delete process.env.BRAIN_LIVE;
    else process.env.BRAIN_LIVE = valuePrior;
  });

  TEST_CASES.map((thisCase) =>
    test(thisCase.description, () => {
      if (thisCase.given === undefined) delete process.env.BRAIN_LIVE;
      else process.env.BRAIN_LIVE = thisCase.given;
      expect(isBrainLive()).toEqual(thisCase.expect);
    }),
  );

  test('a typo fails loud, so it never reads as a green default run', () => {
    process.env.BRAIN_LIVE = 'yes';
    const error = getError(() => isBrainLive());
    expect(error).toBeInstanceOf(ConstraintError);
    expect(error.message).toContain('BRAIN_LIVE must be `true` or unset');
    expect(error.message).toContain('yes');
  });
});
