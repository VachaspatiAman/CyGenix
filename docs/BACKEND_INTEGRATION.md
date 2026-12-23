# Backend Integration Guide

The frontend is currently configured in **mock mode** (`NEXT_PUBLIC_API_MODE=mock`) using `useCygenixStore` (`localStorage` key: `cygenix-demo-store-v1`) and `src/services/mock/mockApi.ts`.

## Connecting a Real Backend

1. Set `NEXT_PUBLIC_API_MODE=http` and `NEXT_PUBLIC_API_BASE_URL` in `.env.local`.
2. Implement HTTP adapters satisfying the interfaces in `src/services/api/contracts.ts`.
3. Swap the exports in `src/services/repositories/index.ts` based on `API_MODE`.
4. Replace client-side demo login in `src/store/useCygenixStore.ts` with HTTP-only session cookies or JWT bearer auth enforced by the backend API.
5. Enforce all role checks, credit ledger transactions, atomic escrow locks, and withdrawal approvals inside server-side database transactions.
