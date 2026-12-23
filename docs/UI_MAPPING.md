# CyGenix UI Mapping (Google Stitch → Next.js App Router)

**Source of Truth:** Google Stitch Project `CyGenix Platform Design System` (`https://stitch.google.com/projects/15295349125520565670`)  
**Total Canvas Nodes Inspected:** 119 (57 Desktop Screens, 59 Mobile Variants, `DESIGN.md`, `uploads/image-5a5fd2.png`, label note)  
**Design System:** Editorial Enterprise (`Cormorant Garamond` + `Inter`, Warm Ivory `#F5F0E7`, Soft Beige `#E9DFD0`, Card Surface `#FCFAF6`, Deep Espresso `#38251B`, Antique Bronze `#A77B50`, Primary `#7D562F`, Border Beige `#D9CCBA`).  
**Assets Extracted:** 15 JPG images + 1 archival paper PNG texture saved under `public/images/`.

| Stitch Screen | Source HTML | Next.js Route | Status |
|---|---|---|---|
| CyGenix — Design System | `DESIGN.md` | `/design-system` | Complete |
| Welcome / Landing Page | `01-03-welcome-landing` | `/` | Complete |
| Login | `01-04-login` | `/login` | Complete |
| Sign Up | `01-05-signup` | `/signup` | Complete |
| OTP Verification | `01-06-otp-verification` | `/otp-verification` | Complete |
| Forgot Password | `01-07-forgot-password` | `/forgot-password` | Complete |
| Reset Password | `01-08-reset-password` | `/reset-password` | Complete |
| Email Verification | `01-09-email-verification` | `/email-verification` | Complete |
| Business Registration 01–03 | `01-10`–`01-12` | `/register/business` (3-step wizard) | Complete |
| Freelancer Registration 01–04 | `01-13`–`01-16` | `/register/freelancer` (4-step wizard) | Complete |
| Business Dashboard Overview | `biz-01-dashboard` | `/business/dashboard` | Complete |
| Business AI Powered Analysis | `biz-02-ai-analysis` | `/business/ai-analysis` | Complete |
| Business Explore Categories & Subcategories | `biz-03`, `biz-03b`, `biz-03c` | `/business/categories` | Complete |
| Business Templates Gallery & Preview Modal | `biz-03d`, `biz-03e` | `/business/templates` | Complete |
| Business Instant Connect | `biz-05-instant-connect` | `/business/instant-connect` | Complete |
| Business Contributor Profile | `biz-05b-contributor-profile` | `/business/freelancers/[id]` | Complete |
| Business Post Requirement & Execution Modal | `biz-06`, `biz-06b` | `/business/projects/new` | Complete |
| Business Workspace & Milestones | `biz-07-workspace` | `/business/contracts`, `/business/contracts/[id]` | Complete |
| Business Credits Overview | `biz-08-credits-billing` | `/business/wallet` | Complete |
| Business My Requirements | `biz-09-my-requirements` | `/business/projects` | Complete |
| Business Review Proposals | `biz-09b-review-proposals` | `/business/proposals` | Complete |
| Business Requirement Details | `biz-09c` | `/business/projects/[id]` | Complete |
| Business Reviews & Feedback | `biz-10-reviews-feedback` | `/business/reviews` | Complete |
| Business Notifications | `biz-11`, `biz-11b` | `/business/notifications` + Header Popover | Complete |
| Business Settings & Support (12 modules) | `biz-12`–`biz-12l` | `/business/settings` (12 tabs) | Complete |
| Business Messaging Centre | `biz-13-messages` | `/business/messages` | Complete |
| Freelancer Home Dashboard | `user-01-dashboard` | `/freelancer/dashboard` | Complete |
| Freelancer Messaging Centre | `user-02-messages` | `/freelancer/messages` | Complete |
| Freelancer Analytics Dashboard | `user-03-analytics` | `/freelancer/analytics` | Complete |
| Freelancer Explore Opportunities | `user-04-explore-opportunities` | `/freelancer/explore` | Complete |
| Freelancer My Applications | `user-05-my-applications` | `/freelancer/proposals` | Complete |
| Freelancer My Work | `user-06-my-work` | `/freelancer/projects` | Complete |
| Freelancer My Portfolio | `user-07-my-portfolio` | `/freelancer/portfolio` | Complete |
| Freelancer My Templates & Manage | `user-08`, `user-08a` | `/freelancer/templates`, `/freelancer/templates/[id]` | Complete |
| Freelancer Earnings & Wallet | `user-09-earnings-wallet` | `/freelancer/wallet` | Complete |
| Freelancer My Profile | `user-10-my-profile` | `/freelancer/profile` | Complete |
| Freelancer Notifications | `user-11-notifications` | `/freelancer/notifications` | Complete |
| Freelancer Settings & Support | `user-12-settings-support` | `/freelancer/settings` | Complete |
| Shared Disputes & Support | `shared-disputes-support` | `/business/disputes`, `/freelancer/disputes` | Complete |
| Super Admin Platform Console | Built on Stitch Design System | `/admin/*` (15 routes) | Complete |

*All mobile Stitch variants (`390px`) are implemented responsively on the same canonical App Router routes using mobile drawer navigation, fluid grids, and horizontal table scrolling.*
