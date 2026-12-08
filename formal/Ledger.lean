import Lean

namespace LeanChain

def transfer (sender receiver quantity : Nat) : Option (Nat × Nat) :=
  if quantity > 0 ∧ quantity ≤ sender then
    some (sender - quantity, receiver + quantity)
  else none

theorem conservation (sender receiver quantity : Nat)
    (h : quantity > 0 ∧ quantity ≤ sender) :
    (sender - quantity) + (receiver + quantity) = sender + receiver := by
  omega

theorem insufficient (sender receiver quantity : Nat)
    (h : sender < quantity) :
    transfer sender receiver quantity = none := by
  simp [transfer, Nat.not_le.mpr h]

end LeanChain
