import LeanSVM

open LeanSVM

namespace ReceiptPilot

/-- One-shot digest gate for a pre-provisioned, program-owned fixture account.
    This pilot deliberately has no public account initialization instruction. -/
def entrypoint (input : Ptr) : SolanaM Unit := do
  let (state, ix, programId) ← Input.parse1 input
  SolanaM.require (← AccountView.isWritable state) Err.invalidAccountData
  SolanaM.require (← AccountView.isSigner state) Err.missingRequiredSignature
  SolanaM.require (← pubkeyEq (AccountView.ownerPtr state) programId) Err.illegalOwner
  SolanaM.require ((← AccountView.dataLen state) == 104) Err.invalidAccountData
  SolanaM.require (ix.len == 96) Err.invalidInstructionData
  SolanaM.require ((← AccountView.readDataU64 state 96) == 0) Err.invalidAccountData
  let p := AccountView.dataPtr state
  SolanaM.require (← pubkeyEq p ix.ptr) Err.invalidInstructionData
  SolanaM.require (← pubkeyEq (p + 32) (ix.ptr + 32)) Err.invalidInstructionData
  SolanaM.require (← pubkeyEq (p + 64) (ix.ptr + 64)) Err.invalidInstructionData
  AccountView.writeDataU64 state 96 1

end ReceiptPilot
