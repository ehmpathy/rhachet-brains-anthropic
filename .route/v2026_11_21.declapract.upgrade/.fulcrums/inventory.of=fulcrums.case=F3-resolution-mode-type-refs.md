# F3 · resolution-mode type refs under module=node16

## .the fork

the practice set `module: node16`. three type-only refs to the esm-only sdk failed TS1479.

- **A** — keep node16; each ref names `resolution-mode: import` via the `import()` type form
- **B** — revert `tsconfig.json` to `module: commonjs`; the practice would re-apply node16 next run

## .taken

A. it fixes the cause the practice introduced and survives the next upgrade. B fights the practice.

## .rework

clean. three type refs in two src files and one test file.

## .confidence

85%. the `import()` form passes tsc 5.4 and biome 2.3.8. the emitted `.d.ts` carries the `with`
syntax, but it sits only in a file the package entry never reaches.

## .where

`src/domain.operations/repls/genBrainRepl.ts` · `extractResultFromQuery.ts` · `extractResultFromQuery.test.ts`
