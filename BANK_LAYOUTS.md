# Additional bank report layout support

The converter recognizes multi-date transaction-ID reports by explicit column headers, extracts value date, transaction date, posted timestamp, transaction reference, narration, withdrawal/deposit amount and balance from their actual page positions, and retains source detail in a separate sheet. It does not use balance movements to guess the debit/credit column for such reports.

When serial numbers skip or the opening balance is absent, the report is treated as a selected/incomplete extract. Excel and printable review are still available. Full-statement Tally XML generation is blocked; provide the complete bank statement with confirmed controls, then configure existing bank and suspense ledgers. No client statement or example containing client information is stored here.
