# LeanChain by Solana Clawd

**Don't just execute. Prove. Learn.**

LeanChain is an independent experimental chain research project with a proof-guided learning architecture. The first milestone is a deterministic, local research journal and bounded reinforcement-learning policy. It is not a live blockchain.

Start with the [LeanChain ecosystem status](docs/ECOSYSTEM-STATUS.md) for the current backend milestones, Solana client and compiler work, policy and proof receipts, and the separate Solana program deployments.

## Run the foundation

Requires Node.js 20+; no dependencies, wallet, RPC, or credentials.

```sh
node --test src/learning.test.cjs
node src/demo.cjs
```

The demo uses synthetic evidence, not actual theorem results. The policy selects proof search, differential testing or counterexample search, records a bounded reward and uses the accumulated history for the next decision. The journal is hash-linked and replayable, not an authenticated ledger.

## Lean SVM integration

[Compiler integration](integration/lean-svm/README.md) pins Anatoly Yakovenko's upstream Lean SVM, the Solana Clawd fork and Lean Solana Kit, with separate compatibility boundaries and contribution history. The import probe is not a runtime refinement proof. No live SVM execution is claimed.

## Build the backend chain

See the [backend build guide](docs/BACKEND-BUILD.md) for local signed-ledger tests, private prototype instructions, formal verification gates and the separate Railway backend plan.

## Roadmap

See [architecture](docs/ARCHITECTURE.md). The ecosystem now includes scoped state-transition models and separate prover tooling. Full runtime refinement, live SVM integration, distributed consensus, Block-0 Guard, LeanChain Molt and token adapters remain open. Clawd Chain remains a separate test network.

Apache-2.0; see [LICENSE](LICENSE) and [COPYRIGHT.md](COPYRIGHT.md). Contributor assignment terms require separate legal review and execution; no transfer of upstream copyright is implied.

## Future noncommercial releases

See the [noncommercial release policy](docs/licensing/NONCOMMERCIAL-POLICY.md) for the maintainer's prospective direction. The current Apache-2.0 license and upstream permissions remain unchanged; no new restricted license is in effect.
