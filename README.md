# LeanChain by Solana Clawd

**Don't just execute. Prove. Learn.**

LeanChain is an independent experimental chain research project with a proof-guided learning architecture. The first milestone is a deterministic, local research journal and bounded reinforcement-learning policy. It is not a live blockchain.

## Run the foundation

Requires Node.js 20+; no dependencies, wallet, RPC, or credentials.

```sh
node --test src/learning.test.cjs
node src/demo.cjs
```

The demo uses synthetic evidence, not actual theorem results. The policy selects proof search, differential testing or counterexample search, records a bounded reward and uses the accumulated history for the next decision. The journal is hash-linked and replayable, not an authenticated ledger.

## Lean SVM integration

[Compiler integration](integration/lean-svm/README.md) pins Anatoly Yakovenko's upstream Lean SVM, the Solana Clawd fork and Lean Solana Kit, with separate compatibility boundaries and contribution history. The Lake import probe is not yet built. No live SVM execution is claimed.

## Build the backend chain

See the [backend build guide](docs/BACKEND-BUILD.md) for local signed-ledger tests, private prototype instructions, formal verification gates and the separate Railway backend plan.

## Roadmap

See [architecture](docs/ARCHITECTURE.md). Future Lean 4 state-transition proofs, SVM integration, independent verifier/prover, Block-0 Guard, LeanChain Molt and token adapters are not implemented. Clawd Chain remains a separate test network.

Apache-2.0; see [LICENSE](LICENSE) and [COPYRIGHT.md](COPYRIGHT.md). Contributor assignment terms require separate legal review and execution; no transfer of upstream copyright is implied.

## Future noncommercial releases

See the [noncommercial release policy](docs/licensing/NONCOMMERCIAL-POLICY.md) for the maintainer's prospective direction. The current Apache-2.0 license and upstream permissions remain unchanged; no new restricted license is in effect.
