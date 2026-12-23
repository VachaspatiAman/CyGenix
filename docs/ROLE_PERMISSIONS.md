# Role Permissions Matrix (Demo Mode)

> **Security Note:** Frontend role switching is strictly for demonstration. Production authorization MUST be enforced server-side.

| Capability | Business | Freelancer | Super Admin |
|---|---|---|---|
| Public Landing & Design System | Yes | Yes | Yes |
| Public Registration | Yes (`/register/business`) | Yes (`/register/freelancer`) | **No** |
| Purchase Demo Credits | Yes | No | Manage Packages |
| Post & Manage Requirements | Yes | Browse & Save | Monitor All |
| Submit & Withdraw Proposals | Review / Accept / Reject | Yes | Monitor All |
| Approve Milestones / Release Escrow | Yes | Submit Deliverables | Monitor / Disputes |
| Request Withdrawals | No | Yes | Approve / Settle / Reject |
| Verify / Suspend Accounts | No | No | Yes |
| Categories, Skills, FAQs & Settings | Read | Read | Full CRUD |
| Audit Logs | No | No | Read All |
