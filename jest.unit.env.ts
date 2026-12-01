import { ConstraintError } from 'helpful-errors';

/**
 * .what = sanity check that unit tests run only in the 'test' environment
 * .why =
 *   - prevent test data in prod state
 *   - prevent mutations with financial impact
 * .note = the same env names as the jest.integration.env.ts guard (CONFIG, I_KNOW_THE_RISKS),
 *   so one bypass covers every suite
 */
if (
  (process.env.NODE_ENV !== 'test' ||
    (process.env.CONFIG && process.env.CONFIG !== 'test')) &&
  process.env.I_KNOW_THE_RISKS !== 'true'
)
  throw new ConstraintError(
    `unit-test config must be 'test' — set NODE_ENV=test and CONFIG=test (or I_KNOW_THE_RISKS=true to override)`,
    { nodeEnv: process.env.NODE_ENV ?? null, config: process.env.CONFIG ?? null },
  );
