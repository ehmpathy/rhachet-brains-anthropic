#!/usr/bin/env bash
######################################################################
# .what = run one stage of `npm run test:lint` on its own
#
# .why  = `test:lint` chains its stages with `&&`, so one red stage
#         hides every stage after it. a red `cycles` stage, for one,
#         leaves `deps` unrun and unknown. this runs a single stage so
#         each gate can be read alone.
#
# usage:
#   rhx test.lint.stage --stage biome
#   rhx test.lint.stage --stage cycles
#   rhx test.lint.stage --stage deps
#
# guarantee:
#   - runs exactly `npm run test:lint:<stage>`; no other command
#   - --stage must be one of: biome, cycles, deps (else exit 2)
#   - exit 0 = stage passed, 1 = stage failed, 2 = bad input
######################################################################

set -euo pipefail

STAGE=""
while [ $# -gt 0 ]; do
  case "$1" in
    --stage) STAGE="${2:-}"; shift 2 ;;
    --help|-h) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "✋ ConstraintError: unknown argument: $1" >&2; exit 2 ;;
  esac
done

case "$STAGE" in
  biome|cycles|deps) ;;
  *)
    echo "✋ ConstraintError: --stage must be one of: biome, cycles, deps" >&2
    echo "   └─ e.g. rhx test.lint.stage --stage deps" >&2
    exit 2
    ;;
esac

echo "🐢 test:lint:${STAGE}"
if npm run "test:lint:${STAGE}"; then
  echo "🐚 test:lint:${STAGE} ─ ✨ passed"
  exit 0
fi
echo "🐚 test:lint:${STAGE} ─ ⛈️ failed" >&2
exit 1
