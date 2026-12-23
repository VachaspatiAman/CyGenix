# Cygenix

Cygenix is a frontend demo marketplace for businesses, freelancers, and platform administrators.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo accounts

- Business: `business@cygenix.demo`
- Freelancer: `freelancer@cygenix.demo`
- Super Admin: `admin@cygenix.demo`
- Password: `Cygenix123!`

Use the account buttons on `/login`. Demo state is persisted in browser storage.

## Key routes

- Public: `/`, `/about`, `/how-it-works`, `/freelancers`, `/projects`, `/pricing`, `/contact`, `/faq`, `/help`, `/privacy`, `/terms`
- Auth: `/login`, `/role`, `/register/business`, `/register/freelancer`, `/forgot-password`
- Business: `/business/dashboard`, `/business/projects`, `/business/wallet`, `/business/profile`
- Freelancer: `/freelancer/dashboard`, `/freelancer/explore`, `/freelancer/wallet`, `/freelancer/withdrawals`, `/freelancer/profile`
- Admin: `/admin/dashboard`, `/admin/businesses`, `/admin/freelancers`, `/admin/transactions`, `/admin/withdrawals`, `/admin/analytics`, `/admin/settings`

## Architecture

- `src/app`: App Router routes
- `src/components`: layouts and shared presentation
- `src/store`: persisted Zustand demo state
- `src/types`: shared domain types
- `src/services`: API integration boundary
- `docs`: API, credit, and UI documentation

No real authentication, email, payout, payment, or backend processing is performed.
