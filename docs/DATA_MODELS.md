# Data Models

All TypeScript domain interfaces live in `src/types/index.ts`.

Primary entities:
- `User`, `DemoSession`, `UserRole` (`BUSINESS` | `FREELANCER` | `SUPER_ADMIN`)
- `BusinessProfile` (tracks `availableCredits`, `reservedCredits`, `spentCredits`, `refundedCredits`, `purchasedCredits`, `gstin`, `verification`)
- `FreelancerProfile` (tracks `availableEarnings`, `pendingEarnings`, `reservedWithdrawalCredits`, `withdrawnCredits`, `rejectedWithdrawalCredits`, `lifetimeEarnings`, `skills`, `experience`, `education`, `certifications`)
- `Project` (statuses: `draft`, `open`, `in_progress`, `in_review`, `completed`, `cancelled`; types: `instant`, `project`, `contract`)
- `Proposal` (statuses: `pending`, `shortlisted`, `accepted`, `rejected`, `withdrawn`)
- `Contract` & `Milestone` (escrow tracking and deliverable sign-off)
- `CreditTransaction` (immutable ledger entry with unique `id`, `userId`, `type`, `amount`, `direction`, `status`, `projectId`)
- `WithdrawalRequest` (`pending` → `approved` → `settled` | `rejected`)
- `CreditPackage`, `SolutionTemplate`, `CategoryItem`, `PortfolioItem`
- `Conversation`, `MessageItem`, `NotificationItem`, `ReviewItem`, `SupportTicket`, `AuditLog`, `FaqItem`, `Announcement`, `PlatformSettings`
