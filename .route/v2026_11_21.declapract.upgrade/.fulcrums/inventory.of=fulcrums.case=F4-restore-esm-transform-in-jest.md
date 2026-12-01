# F4 · restore the esm transform in jest integration config

## .the fork

the practice dropped the `@anthropic-ai` transform from `jest.integration.config.ts`, so jest
cannot load the esm-only sdk.

- **A** — restore the `@anthropic-ai` whitelist + `mjs` transform in this repo's config
- **B** — change `importEsmSafe`'s jest branch to a non-transform load path (e.g. a subprocess)

## .taken

A. it restores the exact config `origin/main` ran green on, and `importEsmSafe`'s `.note` already
names that config as its dependency. B redesigns a sound communicator.

## .rework

clean. one config block. the next declapract run may revert it again — the clamp
`importEsmSafe.sdkUnderJest.integration.test.ts` will then fail loud.

## .confidence

90%.

## .where

`jest.integration.config.ts`
