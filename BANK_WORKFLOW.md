# Bank statement and Tally workflow

Upload a PDF, Excel/CSV file or extracted source text. Confirm opening and closing balances when not supplied by the statement. The Transactions and Checks sheets retain dates, debit and credit amounts, running balances, narration, references and source row evidence. Dates are native Excel dates; amounts are numbers.

For Tally, enter the exact existing bank ledger and suspense ledger names once and save them on your device. Optional rules use `description text => exact existing counter ledger name`, one per line. Unmatched or ambiguous descriptions are assigned to suspense. Bank PDF auto-export is blocked until all transaction balances reconcile and unassigned lines are resolved. Do not assume that suspense entries represent revenue or expenses. Review the classification sheet; import the XML only once, in a backup test company first, using Tally's XML import for vouchers. No live Tally company has been tested.

The entry point assembles a versioned copy of the existing client-side bundle with a verified patch. `assets/base-9cb07313.html` is the unchanged prior app. No client data is part of the repository or transmitted by this app. The original PDF format must still be confirmed before professional reliance. Unsupported statement layouts should be corrected from source rather than guessed.

Synthetic two-page PDF tested: three transactions, opening 1000.00, debits 175.00, credits 400.00, closing 1225.00; all three balances reconciled. Regression checks tested numeric dates and values, XML debit/credit balance, suspense fallback, ambiguous matches and blocking mismatched/missing controls. Real-world statements require independent reconciliation.
