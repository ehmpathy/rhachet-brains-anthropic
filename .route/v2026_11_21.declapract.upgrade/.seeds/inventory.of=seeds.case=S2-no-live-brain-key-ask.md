# S2 · no live-brain key ask

## .said

correction to my last send: strike the key ask. no live-brain api key is asked for: a test that calls the live claude or openrouter api is an ungated test (bulletin live-brain-tests-three-tiers). outcome: each of the 4 live-api suites and acceptance either mocks the brain, or skips unless a named flag targets it, so the suite is green with no ANTHROPIC_API_KEY or OPENROUTER_API_KEY on the box. the cycle-lint practice defect still goes to declapract-typescript-ehmpathy as a radio task. no commit, no release.

## .settled

- the key ask (ANTHROPIC_API_KEY, OPENROUTER_API_KEY for ehmpath/test) is struck. S1's key hold is void
- a test that calls a live claude or openrouter api is an ungated test (bulletin live-brain-tests-three-tiers)
- each of the 4 live-api integration suites, and acceptance, either mocks the brain or skips unless
  a named flag targets it
- the bar: the suite is green with no ANTHROPIC_API_KEY or OPENROUTER_API_KEY on the box
- the cycle-lint practice defect still goes upstream as a radio task
- no commit, no release

## .landed

| artifact | change |
|---|---|
| `src/.test/infra/isBrainLive.ts` + `describeBrainLive.ts` + `isBrainLive.test.ts` | the named flag `BRAIN_LIVE=true` |
| 4 live-api integration suites, 2 acceptance suites | live blocks gated on the flag |
| `jest.acceptance.prepare.ts` | strict keyrack only under the flag |
| `blocker/3.1.repair.test.defects.md` | one hold: the practice fix |
