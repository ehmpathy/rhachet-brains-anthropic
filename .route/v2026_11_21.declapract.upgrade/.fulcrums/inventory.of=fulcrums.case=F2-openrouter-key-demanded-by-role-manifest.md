# F2 · OPENROUTER_API_KEY demanded by a role manifest

## .the fork

`.agent/repo=ehmpathy/role=mechanic/keyrack.yml:15` declares `env.test: OPENROUTER_API_KEY`.
`.agent/keyrack.yml:6` extends that file. `jest.acceptance.prepare.ts:48` sources keyrack in
strict mode, so acceptance refuses without the key. no test reads it (grep of `src`: 0 matches).

- **A** — keep the key in the human ask; one vault entry closes it now
- **B** — drop the demand: the strict source reads only this repo's own `env.test` keys. the
  source is practice-shipped, so the fix belongs upstream

## .taken

A, with the evidence in the blocker. the drop test holds (a key no test reads), but a drop from
the ask alone leaves acceptance refused at `jest.acceptance.prepare.ts:48`. the human ask
already carries both keys.

## .rework

clean. B later removes no file here; the vault entry simply goes unread.

## .confidence

75%. B is the durable fix, but it is not in radio task `01fb568f1f1ff469`. whether to append it
there is the open part.

## .verdict

superseded. no live-brain key is asked for (bulletin live-brain-tests-three-tiers). the live
suites gate on `BRAIN_LIVE=true`, and `jest.acceptance.prepare.ts` sources keyrack `strict` only
under that flag. the default tier is green with neither key on the box. see F5.

## .where

`blocker/3.1.repair.test.defects.md` § the OPENROUTER demand
