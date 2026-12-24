# Phaser Arcade Physics issue 7477

| Checkout | Stalled crossings | Lost forward velocity |
| --- | --- | --- |
| `f23171b8caf432b53c2600fe4bfdb40a608ea08e` | 2880 / 7200 | 2880 / 7200 |
| `7fcb1176c5fa96ebfd656d40531e44a01b806139` | 0 / 7200 | 0 / 7200 |

Run `npm ci` on each checkout and run `node /path/to/crossings.cjs` from its root. The script uses the checkout's Arcade World, a dynamic body and two adjacent static bodies. Each row checks 600 surface positions at one frame rate, gravity direction and collider order. The errors column counts changes in forward velocity. The issue reporter Dark-StarStudios supplied the fractional dimensions and the idea of checking the second axis.

The replay applies the candidate test file to the base before running the regression and controls. The full candidate suite ran with six workers. Node 24.22.0, npm 11.19.1, macOS arm64. Browser rendering was not tested.

The first full run passed the assertions but exited with an uncaught canvas callback error. See first-suite.log. The affected graphics file passed separately on both commits. The optional Webpack example-copy destination was absent.

The receipt records the original logs' SHA-256 digests. Local worktree paths in the public logs have been redacted, so those files have different digests.
