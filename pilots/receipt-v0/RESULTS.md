# Local pilot result

- Lean 4.36.0 kernel replay accepted the exact public conservation theorem
  twice; axiom audit: `propext`, `Quot.sound`. The replay bundle and learning
  checkpoint matched byte-for-byte across the two runs.
- Bundle SHA-256: `e7971121f41e0f603eed75a0c65dbe9dd50e17024b86d81203fbf89d23d264dc`.
- Receipt ELF: 1,744 bytes, SHA-256
  `6fa376b3d899b7c615b8802bf79c395662b9acfbe5a45a31d711668ab56e82db`.
  All three compiler validators reported certified, with zero unverified
  peephole rewrites. This does not establish source-to-ELF refinement.
- LiteSVM 0.18.2: seven checks passed. Wrong job, statement, bundle, signer,
  and readonly cases left state unchanged. Exact receipt cost 101 CU in
  this fixture. Replay failed with a different transaction signature.
- Learning simulation: +1 checkpoint after checked replay; a duplicate
  receipt rejected; next strategy was differential testing.
- Smol launcher passed shell syntax check, not a guest boot. No KVM exposed
  on the test host. No Arweave/AO, devnet, mainnet or payment action.
