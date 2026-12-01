# F1 · dpdm cycles in prod deps

## .the fork

the practice's `test:lint:cycles` gate fails on 8 cycles, all wholly inside deps.
`rule.forbid.dpdm-exclude-change` forbids an exclude for a prod dep.

- **A** — hold the upgrade until upstream deps ship cycle-free releases
- **B** — ship the upgrade with `test:lint:cycles` red, and track the upstream fixes
- **C** — exclude `rhachet` alone (a peer + devDep); hold on the rest

## .taken

none by the driver; halted for a human decision.

## .verdict

none of A, B, C. a cycle check that grades code this repo cannot change is a defect in the
practice that ships the check. the practice must judge only cycles that pass through the repo's
own src. no dependency exclude here; no ship with the check red. the fix goes upstream as radio
task `01fb568f1f1ff469` → `ehmpathy/declapract-typescript-ehmpathy`.

## .rework

clean. the repo side changes no file; it takes the released practice via `declapract.upgrade exec`.

## .confidence

decided by the human; no driver confidence owed.

## .where

`.route/v2026_11_21.declapract.upgrade/3.1.repair.test.defects.yield.md` § D3 ·
`blocker/3.1.repair.test.defects.md` § 1
