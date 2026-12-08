import LeanSVM.Verify

namespace LeanChainSVM

-- Compile-time import probe only. No new runtime-refinement claim.
def integrationVersion : Nat := 1

theorem integrationVersion_eq : integrationVersion = 1 := rfl

end LeanChainSVM
