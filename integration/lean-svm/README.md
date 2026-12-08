# LeanChain / Lean SVM integration

LeanChain integrates Anatoly Yakovenko's Apache-2.0 Lean-to-sBPF compiler as a pinned dependency, not as a claim of ownership. See [upstream](https://github.com/aeyakovenko/lean-svm) and [pins](pins.json). Our fork and contribution heads are recorded separately.

## Build (explicit developer action)
Install Lean 4.36.0 via elan in an isolated research workspace without secrets. Review upstream code first. From this directory run `lake update` and `lake build`. Check the generated manifest against pins.json and retain it as build evidence. This import probe checks API availability; it does not prove compiler correctness or execute an SVM transaction. This PR has not run either command.

For compiler and LiteSVM conformance, check out the exact upstream revision and follow its documented build/test procedure. Capture stdout, exit codes, source pins, binary hashes and axiom audits. Never equate unsupported, resource exhaustion or unexecuted checks with a proof.

## Contributions and follow-up
- [PR #29](https://github.com/aeyakovenko/lean-svm/pull/29): closed; upstream commit [d27a8bf](https://github.com/aeyakovenko/lean-svm/commit/d27a8bfacfc44fbea9cdfab2d3d5dbf17523763a) adds certified Keccak parity tests. This does not assert the PR branch was merged verbatim.
- [PR #42](https://github.com/aeyakovenko/lean-svm/pull/42): closed; upstream commit [ab6783ce](https://github.com/aeyakovenko/lean-svm/commit/ab6783ce437948204bc61c3cae90254e8a6701f1) implements by-key CPI resolution and duplicate-meta handling with parity tests. This does not assert the PR branch was merged verbatim.
- [PR #37](https://github.com/aeyakovenko/lean-svm/pull/37): open Falcon-512/FN-DSA-512 contribution; experimental, excluded from the baseline until independently reviewed and tested. PR #38 is a closed related submission.

## Kit compatibility
The pinned Solana Clawd kit fork depends on an older compiler revision recorded in pins.json. Build the kit in its own workspace using its own manifest. Do not silently override its dependency. Port and verify before combining.

## Recursive research
Use CPI alias handling, Keccak parity and later Falcon conformance as fixed research targets. The existing research policy selects experiment categories; do not feed a synthetic score or self-reported successful proof into a trusted verifier. Evidence must be checked independently. No automatic code merge, on-chain upgrade, private audit disclosure or token payment.

The local LeanChain ledger is not yet an SVM runtime. This integration establishes a toolchain dependency only; Block-0, SPL/p-token and Token-2022 execution remain future work.

## Program and PQ candidates

See [candidate evidence and verification gates](EVIDENCE.md). These are independent source pins, not baseline dependency upgrades or verified release artifacts.
