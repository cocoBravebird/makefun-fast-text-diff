# Text-diff speed trial

[![make.fun · Diff two texts faster](https://make.fun/badge/diff-speed-01-run-20261126.svg)](https://make.fun/bounty/diff-speed-01-run-20261126) [![rank](https://make.fun/badge/diff-speed-01-run-20261126/cocoBravebird/makefun-fast-text-diff/rank.svg)](https://make.fun/bounty/diff-speed-01-run-20261126/leaderboard) [![reward](https://make.fun/badge/diff-speed-01-run-20261126/cocoBravebird/makefun-fast-text-diff/reward.svg)](https://make.fun/bounty/diff-speed-01-run-20261126)

[Competition brief](https://make.fun/bounty/diff-speed-01-run-20261126)

Local prototype for the make.fun “Diff two texts faster” competition. The implementation uses a compact integer frontier and backtracks to preserve the specified deletion-first tie break. It preserves CRLF, missing final newlines, and context-hunk boundaries.

Requires Node.js 22 or newer. Set MAKEFUN_INPUT_DIR to the directory containing cases.json and MAKEFUN_OUTPUT_DIR to an existing output directory, then run node main.ts. The result is answers.json.

Validated against all four official practice outputs, byte for byte, plus 18,000 randomized comparisons against makefun-diff 1.0.0. On this machine in an alternating in-process benchmark of nine runs per version, median total for the four practice cases was 374 ms versus 896 ms for the house implementation. This is not a final leaderboard result.

The contest kit and its test dataset are not included.
