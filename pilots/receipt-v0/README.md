# LeanChain / one-shot receipt pilot

Research only. The Lean checker verifies a public reference-transfer theorem;
the Solana program verifies fixture commitments, not Lean proof terms. The
runner provisions its state account directly inside LiteSVM and signs only
with ephemeral local test keys. There is no on-chain initializer, issuer
registry, account-per-job PDA, global uniqueness, deployment or payment path.

## Replay

Install Node and Lean 4.36.0. From the root of this repository:

```sh
node pilots/receipt-v0/replay.cjs /tmp/lean-receipt
```

The script pins the exact public Ledger.lean source, checks an explicit expected
theorem type, rejects unexpected axioms and writes a canonical bundle and
three concatenated SHA-256 commitments (job, statement, exact bundle bytes).
It applies one reward to the existing bounded policy only after the local
check, and asserts duplicate-evidence rejection. The example is a single
deterministic checkpoint, not model training or recursive SNARK aggregation.

For a disposable [Smol Machines](https://www.smolmachines.com/docs/local)
worker, use `bash pilots/receipt-v0/smol-replay.sh OUTPUT_DIR` with
`SMOL_REPLAY_IMAGE` set to a reviewed, digest-pinned Linux OCI image containing
Node 22 and Lean 4.36.0 for the host architecture. The launcher requests one
vCPU, 1 GiB, guest networking off, and mounts only copied public pilot inputs
and an output directory. The Lean subprocess has a 30-second limit. Pull or
preload the reviewed image separately. Do not put model or signing credentials
into the image. A compatible virtualization host is required. The launcher has
not been boot-tested here.

## Build and run the receipt gate

Use a separate, built Lean SVM checkout at
`072e1b270c909bc256957c77d81fcaf83863a3d0` (historical fixture pin,
not LeanChain's CPI baseline). This small program has no CPI.
Set `SVM` to the path to that checkout and `OUT` to the replay directory:

```sh
LEAN_PATH="$SVM/.lake/build/lib/lean" lean -DwarningAsError=true \
  -o "$OUT/ReceiptPilot.olean" pilots/receipt-v0/ReceiptPilot.lean
LEAN_PATH="$OUT:$SVM/.lake/build/lib/lean" "$SVM/.lake/build/bin/lean-svm" \
  build ReceiptPilot ReceiptPilot.entrypoint -o "$OUT/receipt.so" --certify
cargo run --locked --release --manifest-path pilots/receipt-v0/runner/Cargo.toml \
  -- "$OUT/receipt.so" "$OUT/commitment.bin"
```

The fixture account must be writable, sign the local transaction, be program
owned and contain the exact job, statement and bundle commitments. Successful
acceptance marks only that fixture consumed. Replay is sent with a different
payer/signature to distinguish the program guard from transaction deduplication.

## Next

1. Boot and independently replay the bundle in a digest-pinned Smol guest.
2. Design production job-account initialization, an authorized issuer, chain
   separation and replay protection across independently created accounts.
3. Review an Arweave upload of **public** fixture data and check readback
   against the bundle hash. This pilot publishes nothing permanently.
4. Rehearse a reviewed release on devnet. Measure proof-wrapper verification
   separately before calling the receipt cryptographically verified on-chain.
