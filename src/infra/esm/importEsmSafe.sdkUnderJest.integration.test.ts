import { given, then, useThen, when } from 'test-fns';

import { importEsmSafe } from './importEsmSafe';

/**
 * .what = clamps that jest's integration config can load the esm-only claude-agent-sdk
 * .why = importEsmSafe's jest branch require()s the sdk, which works only while
 *   jest.integration.config.ts transforms `@anthropic-ai` packages to commonjs. a config
 *   upgrade that drops that transform breaks every repl ask/act test with
 *   `Cannot use import statement outside a module` — and the failure first shows up as
 *   a credential-free load, so this clamp needs no key and no network.
 */
describe('importEsmSafe.sdkUnderJest', () => {
  given('[case1] the esm-only @anthropic-ai/claude-agent-sdk', () => {
    when('[t0] importEsmSafe loads it under jest', () => {
      const loaded = useThen('it loads without a throw', async () => {
        const sdk = await importEsmSafe<{ query: unknown }>({
          specifier: '@anthropic-ai/claude-agent-sdk',
        });
        return { queryKind: typeof sdk.query };
      });

      then('the sdk exposes its query function', () => {
        expect(loaded.queryKind).toEqual('function');
      });
    });
  });
});
