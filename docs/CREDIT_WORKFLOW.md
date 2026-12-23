# Credit & Escrow Ledger Workflow

All platform balances are tracked in **Credits** (default demo conversion: **1 Credit = ₹100**, **0% platform fee**, configurable in `/admin/settings`).

## Lifecycle

1. **Business Credit Purchase (`purchase`):** Adds credits to `availableCredits` and `purchasedCredits`. Creates a `completed` ledger transaction.
2. **Proposal Acceptance (`reserve`):** Validates `availableCredits >= proposedCredits`. Moves amount from Business `availableCredits` → `reservedCredits` and increments Freelancer `pendingEarnings`. Auto-rejects other pending proposals on that project and creates an active `Contract`.
3. **Milestone Approval (`spend` + `earn`):** Moves milestone credits out of Business `reservedCredits` → `spentCredits`, decrements Freelancer `pendingEarnings`, and credits net amount (after configurable fee %) to Freelancer `availableEarnings` and `lifetimeEarnings`.
4. **Withdrawal Request (`withdrawal_reserve`):** Validates `credits >= minWithdrawalCredits` and `credits <= availableEarnings`. Moves credits from `availableEarnings` → `reservedWithdrawalCredits` and queues a `pending` `WithdrawalRequest`.
5. **Admin Settle (`withdrawal`):** Decrements `reservedWithdrawalCredits` and increments `withdrawnCredits`.
6. **Admin Reject (`withdrawal_refund`):** Decrements `reservedWithdrawalCredits` and **restores credits back to `availableEarnings`** (incrementing `rejectedWithdrawalCredits`), ensuring zero credit loss.
