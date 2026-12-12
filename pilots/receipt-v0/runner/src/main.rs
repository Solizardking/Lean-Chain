use {
    litesvm::LiteSVM,
    solana_account::Account,
    solana_address::Address,
    solana_instruction::{account_meta::AccountMeta, Instruction},
    solana_keypair::Keypair,
    solana_message::Message,
    solana_signer::Signer,
    solana_transaction::Transaction,
};

fn attempt(
    svm: &mut LiteSVM,
    payer: &Keypair,
    state: &Keypair,
    program: Address,
    data: Vec<u8>,
    signed: bool,
    writable: bool,
) -> litesvm::types::TransactionResult {
    let mut signers = vec![payer];
    if signed {
        signers.push(state);
    }
    let ix = Instruction {
        program_id: program,
        accounts: vec![if writable {
            AccountMeta::new(state.pubkey(), signed)
        } else {
            AccountMeta::new_readonly(state.pubkey(), signed)
        }],
        data,
    };
    let msg = Message::new(&[ix], Some(&payer.pubkey()));
    svm.send_transaction(Transaction::new(&signers, msg, svm.latest_blockhash()))
}

fn main() {
    let args: Vec<_> = std::env::args_os().collect();
    assert_eq!(args.len(), 3, "usage: runner receipt.so commitment.bin");
    let artifact = std::fs::read(&args[1]).unwrap();
    let commitment = std::fs::read(&args[2]).unwrap();
    assert_eq!(commitment.len(), 96);
    let mut expected = commitment.clone();
    expected.extend_from_slice(&[0; 8]);

    let mut svm = LiteSVM::new();
    let payer = Keypair::new();
    let state = Keypair::new();
    let program = Address::new_unique();
    svm.airdrop(&payer.pubkey(), 2_000_000_000).unwrap();
    svm.add_program(program, &artifact).unwrap();
    svm.set_account(
        state.pubkey(),
        Account {
            lamports: 10_000_000,
            data: expected.clone(),
            owner: program,
            ..Default::default()
        },
    )
    .unwrap();

    for (label, offset) in [("wrong job", 0), ("wrong statement", 32), ("wrong bundle", 64)] {
        let mut bad = commitment.clone();
        bad[offset] ^= 1;
        assert!(attempt(&mut svm, &payer, &state, program, bad, true, true).is_err());
        assert_eq!(svm.get_account(&state.pubkey()).unwrap().data, expected);
        println!("PASS {label}: rejected without state change");
    }
    for (label, signed, writable) in [("missing signer", false, true), ("readonly state", true, false)] {
        assert!(attempt(&mut svm, &payer, &state, program, commitment.clone(), signed, writable).is_err());
        assert_eq!(svm.get_account(&state.pubkey()).unwrap().data, expected);
        println!("PASS {label}: rejected without state change");
    }
    let result = attempt(&mut svm, &payer, &state, program, commitment.clone(), true, true).unwrap();
    expected[96] = 1;
    assert_eq!(svm.get_account(&state.pubkey()).unwrap().data, expected);
    println!("PASS exact receipt accepted: {} CU", result.compute_units_consumed);
    // Different payer makes a different transaction signature. Replay rejection
    // here must come from the program, not LiteSVM's transaction deduplication.
    let another_payer = Keypair::new();
    svm.airdrop(&another_payer.pubkey(), 2_000_000_000).unwrap();
    let err = attempt(&mut svm, &another_payer, &state, program, commitment, true, true).unwrap_err();
    assert!(format!("{:?}", err.err).contains("InvalidAccountData"), "{err:?}");
    assert_eq!(svm.get_account(&state.pubkey()).unwrap().data, expected);
    println!("PASS same job with a new transaction signature: rejected by program");
}
