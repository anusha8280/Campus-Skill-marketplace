# TODO - Campus Skill Marketplace AI Student Platform Upgrade

## Step 1 — Baseline & Plan Confirmation
- [x] Inspected existing backend + frontend files and confirmed current feature set.
- [x] Agreed on approach: keep existing marketplace routes/UI unchanged; add a new `/platform` + `/admin` module with demo-safe AI and additional student features.

## Step 2 — Backend scaffolding (modular API)
- [ ] Add new backend folders: controllers, routes, services, middleware.
- [ ] Create new models (or in-memory stores) for students, notifications, leaderboard, internships, teams, forum, exchange, rewards, portfolio, bookings, admin logs.
- [ ] Implement demo-safe routes under `/api/platform/*`.
- [ ] Seed demo data on server start.
- [ ] Keep existing `/api/skills` and `/api/reviews` intact.

## Step 3 — Frontend scaffolding (routes + theme)
- [ ] Add theme system (dark/light) using CSS variables + glassmorphism styles.
- [ ] Add route shell for `/platform/*` and `/admin`.
- [ ] Add nav items and theme toggle (without breaking existing pages).

## Step 4 — Implement UI features (demo-safe)
- [ ] AI skill recommendations page/rail.
- [ ] AI resume builder.
- [ ] Chatbot assistant.
- [ ] Skill matching.
- [ ] Gamification: XP, badges, leaderboard.
- [ ] Internship marketplace (list + apply).
- [ ] Team formation + peer learning.
- [ ] Portfolio showcase.
- [ ] Service booking.
- [ ] Campus verification.
- [ ] Discussion forum.
- [ ] Skill exchange.
- [ ] Rewards/coins wallet.
- [ ] Placement readiness dashboard.
- [ ] Smart notifications.
- [ ] Admin dashboard.

## Step 5 — Integrate charts/animations
- [ ] Add responsive animated dashboard cards.
- [ ] Add lightweight charts (SVG) for XP, leaderboard, readiness.

## Step 6 — Testing & run
- [ ] Start backend and verify all existing and new endpoints return.
- [ ] Start frontend and verify new routes render.
- [ ] Fix any runtime errors.

