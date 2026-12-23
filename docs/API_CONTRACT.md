# API Contract

Configure via environment variables:

```env
NEXT_PUBLIC_API_MODE=mock
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

Standard JSON envelopes expected by future HTTP adapters (`src/services/api/contracts.ts`):

- **Success:** `{ data: T, pagination?: { page: number, pageSize: number, total: number } }`
- **Error:** `{ error: { code: string, message: string, fields?: Record<string, string> } }`

## Service Interfaces Defined

- `AuthApiContract` (`/auth/login`, `/auth/logout`, `/auth/register/business`, `/auth/register/freelancer`)
- `BusinessApiContract` (`/businesses`, `/businesses/:id`)
- `FreelancerApiContract` (`/freelancers`, `/freelancers/:id`)
- `ProjectApiContract` (`/projects`, `/projects/:id`)
- `ProposalApiContract` (`/proposals`)
- `ContractApiContract` (`/contracts`, `/contracts/:id`)
- `WalletApiContract` (`/wallet/purchases`, `/wallet/transactions`)
- `WithdrawalApiContract` (`/withdrawals`)
- `MessagingApiContract` (`/conversations`, `/notifications`)
- `AdminAnalyticsApiContract` (`/admin/overview`, `/reviews`, `/tickets`)
