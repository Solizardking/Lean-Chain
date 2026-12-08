# Program and PQ integration evidence

See [candidate manifest](evidence-candidates.json) and [baseline pins](pins.json). This records source provenance and pending work, not proof certificates. The baseline Lake dependency is unchanged.

## Verification order

1. At the pinned PQ registry candidate, run `bash formal/check-new-proofs.sh`. This builds the model, runs vector conformance, and audits the six named theorems; four explicit obligations remain. No deployed-byte claim.
2. At the pinned Lean SVM PR #37 head, run `./scripts/build-and-test.sh` and retain logs, certified ELF hashes, and differential test results. Do not assume pre-merge certification transfers to the new head. Universal verifier equivalence and source-to-program refinement are not proved by the PR.
3. At the pinned Lean Solana Kit revision, preserve its existing compiler manifest. In `programs/airdrop` run `lake build Airdrop SolanaOS.AirdropSpec SolanaOS.AirdropNZ`; in `programs/ptoken` run `lake build PToken SolanaOS.PTokenSpec SolanaOS.PTokenNZ`. Run `lake build Proof` separately in each directory on a suitable runner. Only attempt a compiler upgrade in a separate worktree after baseline evidence is recorded.
4. Import evidence into Axiom AiBRL as candidate/source observations only. Promote to model-proved or artifact-bound only when independently checked with exact statement, source and artifact identities. No automated merge, spend, or upgrade.

This is a research integration plan; no live SVM execution or on-chain deployment is implied.
