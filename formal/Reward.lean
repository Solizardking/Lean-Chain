import Lean

namespace LeanChain

def reward (before after : Nat) (passed : Bool) : Int :=
  if passed then (Int.ofNat after) - (Int.ofNat before) else -100

theorem failedReward (before after : Nat) :
    reward before after false = -100 := by
  simp [reward]

theorem noChange (score : Nat) :
    reward score score true = 0 := by
  simp [reward]

end LeanChain
