# LeanChain SVM foundation

## Pinned foundation

LeanChain's SVM work is founded on lean-svm (aeyakovenko/lean-svm), the Lean 4 model of the Solana Virtual Machine. The minimum acceptable revision is `ab6783ce` ("CPI account resolution fix + LiteSVM parity tests"), or any later revision. That commit is the first lean-svm revision containing the CPI account-resolution fix described below. Pins below `ab6783ce` are known-buggy for cross-program invocation (CPI) and must not be used for LeanChain verification work.

This document records the foundation pin only. The LeanChain SVM component is planned, not implemented: nothing here integrates lean-svm into LeanChain yet.

## CPI accounts resolve by key, not by position

CPI is when one Solana program calls another. The caller supplies a list of account infos; the callee declares the account metas it expects. The real runtime matches them by public key. If the caller lists accounts A then B, but the callee asks for B then A, each account still goes to the right place.

Older lean-svm revisions instead paired the callee's metas with the caller's infos positionally — first with first, second with second. That was a model bug: under positional pairing, a reordered call silently hands the callee the wrong accounts, and any proof built on it verifies a machine Solana does not run.

At `ab6783ce`, `cpiResolvedInfos` resolves the callee's account metas against the caller's infos by public key, replacing the positional pairing. When the callee asks for the same key more than once, each later occurrence resolves to an 8-byte alias entry (`cpiDupAccSpec`) rather than a second full copy of the account, matching the runtime's duplicate-account handling.

Positional account resolution is prohibited in LeanChain verification work. Any LeanChain proof, harness or adapter that touches CPI must resolve accounts by key, on a lean-svm pin at or after `ab6783ce`.

## Evidence

- LiteSVM differential tests: 5/5. The by-key resolution behaviour was checked against Solana's real runtime behaviour through LiteSVM, covering reordered and duplicate-account calls.
- The fix carries 20 theorems, checked with the standard axioms only (`propext`, `Classical.choice`, `Quot.sound`) — no added axioms, no `sorry`.

## Integration rule

Any future LeanChain SVM component must build on a lean-svm pin at or after `ab6783ce`. A pin below it is a defect: raise it before use; do not work around it.
