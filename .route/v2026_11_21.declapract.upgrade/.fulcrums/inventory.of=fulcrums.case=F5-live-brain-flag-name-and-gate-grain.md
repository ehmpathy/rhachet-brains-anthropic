# F5 · live-brain flag name and gate grain

## .the fork

the live suites must mock the brain or skip unless a named flag targets them. two choices.

1. **the flag name.** the org holds two forms:
   - `BRAIN_LIVE=true` — `rhachet-roles-bhuild` and `rhachet-roles-rhight` (`src/.test/**/RUN_BRAIN_TEST.ts`),
     both cite bulletin live-brain-tests-three-tiers by name
   - `BRAIN_LIVE_SCOPE=all` — `rhachet` (`rule.require.live-brain-tests-run-on-a-named-flag`)
2. **mock or skip.** a mock proves our wire shape; a skip keeps the live proof one flag away.

## .taken

1. `BRAIN_LIVE=true`, the form the bulletin's own citers use, with rhachet's fail-loud reader
   (any value but `true` or unset throws a `ConstraintError`).
2. skip under the flag, not mock. every gated suite exists to prove a VENDOR fact (a slug reaches
   a model, the sdk loads at runtime, the review round trip completes), which a mock cannot prove.
   the wire shape already has injected-fake unit coverage (`BrainAtom.injectedClient`,
   `BrainAtom.receipt`, `extractResultFromQuery`).
3. gate grain: a whole describe where every case is live (`genBrainAtom`, `genBrainRepl`,
   `BrainAtom.slugReach`); per live block where the suite mixes in config reads
   (`BrainRepl.slugReach`, `commonjsLoadability`, `reviewRoundTrip`). block names stay unchanged,
   so snapshot keys hold.

## .rework

clean. a rename of the flag touches `isBrainLive.ts` and its test; a mock in place of a skip is
per-suite.

## .confidence

85%. the flag split across the org is unsettled; this follows the bulletin-citer majority.

## .where

`src/.test/infra/isBrainLive.ts` · `src/.test/infra/describeBrainLive.ts`
