# inventory.of=fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| F1-dpdm-cycles-in-prod-deps | how to clear dpdm cycles that live in vendor + upstream deps | clean | ruled — practice defect; radio task upstream | n/a (human) |
| F2-openrouter-key-demanded-by-role-manifest | should this repo's tests demand a key only a role manifest declares | clean | superseded — no key is asked for; strict keyrack only under the live flag | n/a (human) |
| F3-resolution-mode-type-refs | `import()` type with `resolution-mode` vs revert `module: node16` | clean | best-guess | 85% |
| F4-restore-esm-transform-in-jest | restore the `@anthropic-ai` jest transform vs a non-jest load path | clean | best-guess | 90% |
| F5-live-brain-flag-name-and-gate-grain | `BRAIN_LIVE=true` vs `BRAIN_LIVE_SCOPE=all`; skip vs mock; gate grain | clean | best-guess | 85% |
