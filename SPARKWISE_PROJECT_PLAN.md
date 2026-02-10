# Spark-Wise: Project Execution Plan

**Purpose**: Execution roadmap for vibe coding Spark-Wise from validated MVP → production-ready v1.0  
**Timeline**: 6 weeks to beta launch  
**Source of truth**: [SPARKWISE_PROJECT_OVERVIEW_1.md](./SPARKWISE_PROJECT_OVERVIEW_1.md)

---

## How to Use This Plan

- **Phases** are 2-week blocks with clear outcomes.
- **Work streams** can be tackled in parallel where dependencies allow.
- **Checkpoints** are go/no-go before moving to the next phase.
- **Tasks** are ordered by dependency; do in sequence unless marked "parallel."
- Reference the overview for UX flows, tech stack, and product principles.
- **Style guide** (`DESIGN_SYSTEM.md` or `/docs/style-guide.md`) and **user flow/journey** (`USER_FLOW.md` or `/docs/user-journey.md`) are created early so design and flow can be iterated without rearchitecting.

---

## Phase 1: Foundation (Weeks 1–2)

**Goal**: New app runs locally with auth, one end-to-end story flow, and editable prompts. No payments or polish yet.

### 1.1 Project & Stack Setup

| # | Task | Notes |
|---|------|--------|
| 1.1.1 | Initialize Next.js + TypeScript + Tailwind + Vite (or Next.js default) | Mobile-first, PWA-ready |
| 1.1.2 | Set up ESLint, Prettier, basic folder structure | `/app`, `/components`, `/lib`, `/prompts` |
| 1.1.3 | Add PostgreSQL on Supabase + Prisma | User, Story, Segment, Subscription tables. One Supabase project for web and future iOS/Android. |
| 1.1.4 | Configure env (e.g. `.env.example`) for DB (Supabase), later Stripe, Supabase Auth, OpenAI | No secrets in repo |

**Checkpoint**: `npm run dev` runs; DB connects; migrations apply.

---

### 1.2 Style Guide

| # | Task | Notes |
|---|------|--------|
| 1.2.1 | Create style guide doc: `DESIGN_SYSTEM.md` or `/docs/style-guide.md` | Single source of truth for design; update when iterating |
| 1.2.2 | Define design tokens: colors, typography, spacing, radii | Map to Tailwind theme or CSS variables |
| 1.2.3 | Define component patterns: buttons, cards, story reader text, choice buttons | Read-aloud–friendly typography (large text, line height) |
| 1.2.4 | Optional: add Tailwind theme or CSS variables that reference the doc | So first UI (auth, form, reader) follows the guide |

**Checkpoint**: Style guide exists in repo; first UI sections (auth, story form, reader) reference it.

---

### 1.3 User Flow / Journey

| # | Task | Notes |
|---|------|--------|
| 1.3.1 | Create user flow doc: `USER_FLOW.md` or `/docs/user-journey.md` | Single source of truth for flow; update when changing screens or order |
| 1.3.2 | Document happy path: Landing → Sign up → Create story → Reader → Parent notes → Library or Create another | Per overview “User Flow (Happy Path)” |
| 1.3.3 | Document decision points: trial vs paid, first-time vs returning, after story complete | Branches (e.g. trial ended → paywall) |
| 1.3.4 | Optional: map each step to route names or key components | So routes and navigation are implemented to match the doc |

**Checkpoint**: User flow doc exists in repo; routes and navigation match (or will match) the documented flow.

---

### 1.4 Auth

| # | Task | Notes |
|---|------|--------|
| 1.4.1 | Integrate Supabase Auth | Email + password only. Same auth for web and future iOS/Android (Supabase SDKs). |
| 1.4.2 | Sign up / sign in / sign out UI | No credit card on signup |
| 1.4.3 | Protect routes: require auth for dashboard and story creation | Redirect to sign-in |
| 1.4.4 | Persist user in DB and link to trial/subscription (schema only) | Trial start date, subscription status |

**Checkpoint**: New user can sign up, sign in, and hit a protected “Create story” route.

---

### 1.5 Trial & Subscription Logic (Schema + Backend Only)

| # | Task | Notes |
|---|------|--------|
| 1.5.1 | Define trial rules in code: 7 days from signup, no card required | Constants: `TRIAL_DAYS = 7` |
| 1.5.2 | Add backend helpers: `isInTrial(user)`, `trialDaysRemaining(user)` | Used by UI and Stripe later |
| 1.5.3 | Stub Stripe (or add Stripe) for subscription product: $9.99/mo, $79.99/yr | No checkout UI yet |

**Checkpoint**: API or server logic can answer “is this user in trial?” and “days left.”

---

### 1.6 Editable Prompts (Moat)

| # | Task | Notes |
|---|------|--------|
| 1.6.1 | Create `/prompts` layout: `master-system-prompt.md`, `lessons/*.md`, `age-ranges/*.md`, `challenge-levels/*.md` | Per overview “Prompt Engineering System” |
| 1.6.2 | Port MVP prompt content from overview/MVP into those markdown files | Preserve 12 lesson themes + master rules |
| 1.6.3 | Implement `loadPrompt(id)` that reads from files (or DB) and caches in dev | No prompts in application code |
| 1.6.4 | Assemble “user prompt” from: age range + lesson + character name + optional direction | Same shape as overview |

**Checkpoint**: Changing a lesson prompt in a file changes story behavior without code deploy.

---

### 1.7 Story Creation (Minimal)

| # | Task | Notes |
|---|------|--------|
| 1.7.1 | Story creation form: age range (3–4 / 5–6), lesson (12 categories), character name | Optional: challenge level, extra characters |
| 1.7.2 | Validate and persist “story request” (metadata only); no AI yet | Table: story_requests or stories with status=draft |
| 1.5.3 | Wire “Create story” to prompt loader and pass params to AI (next stream) | Same API shape for 1.8 |

**Checkpoint**: User can submit a story config; backend has everything needed to call AI.

---

### 1.8 Story Generation (AI)

| # | Task | Notes |
|---|------|--------|
| 1.8.1 | Integrate OpenAI (GPT-4o): one API route that takes story params, returns full story text | Use assembled system + lesson + user prompts |
| 1.8.2 | Define story schema: 3 segments, 2 choices between segments, cause-and-effect | Parse or constrain output so reader can render segments + choices |
| 1.8.3 | Save generated story to DB (text + structure); link to user and trial | Idempotent per “story request” |
| 1.8.4 | Add simple timeout and error handling; target &lt;10s (optimize in Phase 2) | Show “Generating…” and retry or error message |

**Checkpoint**: From “Create story” click to saved story in DB in one flow; readable structure.

---

### 1.9 Story Reader UI

| # | Task | Notes |
|---|------|--------|
| 1.9.1 | Story reader page: show segment 1 text (read-aloud friendly typography) | Mobile-first, large text |
| 1.9.2 | After segment 1, show 2 choices; on tap, show segment 2, then choices, then segment 3 | No branching beyond 3 segments for v1 |
| 1.9.3 | “Story complete” state; then link to “Parent notes” and “Create another” | Matches overview flow |
| 1.9.4 | Parent prompt between segments (e.g. “Ask your child: What do you think will happen?”) | Optional copy from prompts |

**Checkpoint**: User can create one story and read it through with choices; no images or parent notes yet.

---

### Phase 1 Summary Checklist

- [ ] App runs locally with Next.js, DB, Tailwind
- [ ] Style guide exists in repo; first UI sections reference it
- [ ] User flow/journey doc exists in repo; routes match (or will match) the flow
- [ ] Auth: sign up, sign in, protected routes
- [ ] Trial logic in backend (7 days, no card)
- [ ] Prompts in `/prompts`; loaded at runtime; no prompts in code
- [ ] Story creation form → AI → saved story
- [ ] Story reader: 3 segments, 2 choices, completion

**Go/no-go**: If all above pass, proceed to Phase 2.

---

## Phase 2: Core Features (Weeks 3–4)

**Goal**: Library, favorites, one character image per story, parent notes, feedback, &lt;10s generation, mobile-responsive.

### 2.1 Story Library & Favorites

| # | Task | Notes |
|---|------|--------|
| 2.1.1 | Library page: list user’s stories (newest first); title, lesson, date | Paginate or “Load more” |
| 2.1.2 | “Favorite” toggle per story; filter view “All” / “Favorites” | Persist in DB |
| 2.1.3 | From library, open story in reader (re-read); no re-generation | Same reader as Phase 1 |

**Checkpoint**: User can see all stories and re-read or favorite.

---

### 2.2 Character Illustrations

| # | Task | Notes |
|---|------|--------|
| 2.2.1 | After story text is generated, call image API (Stable Diffusion via Replicate) with character + style prompt | One image per story; consistent style prompt |
| 2.2.2 | Store image in Supabase Storage; save URL in story record | URL in DB |
| 2.2.3 | Show image in reader (e.g. top of story or after “Story complete”) | If image fails, show placeholder; don’t block story |
| 2.2.4 | Optional: queue image gen so story appears first, image loads when ready | Graceful degradation |

**Checkpoint**: Every new story has one character illustration; reader shows it.

---

### 2.3 Parent Notes

| # | Task | Notes |
|---|------|--------|
| 2.3.1 | Generate parent notes with AI (same request or follow-up): skill practiced, 2–3 real-life tips, framework name | Use master prompt + lesson; store with story |
| 2.3.2 | Parent notes screen after “Story complete”: skill, tips, framework, optional “Ask your child” prompts | Clear typography, scannable |
| 2.3.3 | Link “Parent notes” from reader and from library (per story) | Same content, same component |

**Checkpoint**: Every story has parent notes; parent can open them after reading.

---

### 2.4 Feedback (Thumbs & Flags)

| # | Task | Notes |
|---|------|--------|
| 2.4.1 | After parent notes: “How was this story?” Thumbs up / Thumbs down | Persist with story; no PII |
| 2.4.2 | “Report this story” with flags: Inappropriate, Off-lesson, Repetitive, Too complex/simple | Store for review; do not show to child |
| 2.4.3 | Thank-you state after feedback; then “Create another” / “View library” | Lightweight |

**Checkpoint**: Feedback is stored and visible in admin or DB for tuning.

---

### 2.5 Performance & Mobile

| # | Task | Notes |
|---|------|--------|
| 2.5.1 | Measure and optimize story generation to &lt;10s (95th percentile) | Stream text if possible; tune model params |
| 2.5.2 | Responsive layout: reader and library work on phone and tablet | Touch-friendly choices |
| 2.5.3 | PWA: manifest + service worker so “Add to Home Screen” works | Optional offline for cached stories |

**Checkpoint**: Generation under 10s; app usable on iOS Safari and Chrome.

---

### Phase 2 Summary Checklist

- [ ] Library with list + favorites
- [ ] One character illustration per story (with fallback)
- [ ] Parent notes generated and displayed
- [ ] Thumbs up/down and report flags
- [ ] &lt;10s story generation; mobile-responsive

**Go/no-go**: All P0 features for “one story + library + notes + feedback” are done.

---

## Phase 3: Launch Readiness (Weeks 5–6)

**Goal**: Trial countdown, payments, upgrade prompts, landing/onboarding, analytics, beta launch.

### 3.1 Trial Countdown & Upgrade Prompts

| # | Task | Notes |
|---|------|--------|
| 3.1.1 | Show trial state in UI: “X days left in your trial” (banner or header) | Use `trialDaysRemaining()` |
| 3.1.2 | Day 5–6: gentle banner; Day 7: modal on story create “Trial ends today – subscribe to continue” | Copy from overview |
| 3.1.3 | At trial end: block new story creation; show upgrade CTA and sign-in | Stripe Checkout or Customer Portal |

**Checkpoint**: User sees countdown and hits paywall when trial ends.

---

### 3.2 Payments (Stripe)

| # | Task | Notes |
|---|------|--------|
| 3.2.1 | Stripe products: $9.99/month, $79.99/year; 7-day trial in Stripe optional (we can enforce in app) | Prefer app-side trial for “no card at signup” |
| 3.2.2 | Checkout flow: “Upgrade” → Stripe Checkout → success/cancel return URLs | Store subscription id and status in DB |
| 3.2.3 | Webhook: `customer.subscription.updated` / `deleted` to update user subscription status | Prevent access when subscription lapses |
| 3.2.4 | “Manage subscription” link (Stripe Customer Portal) for paid users | Billing portal |

**Checkpoint**: User can pay; app knows paid vs trial vs expired.

---

### 3.3 Error States & Edge Cases

| # | Task | Notes |
|---|------|--------|
| 3.3.1 | AI failure: “Something went wrong. Try again?” + retry; don’t deduct from trial unfairly | Log errors |
| 3.3.2 | Content filter: if AI returns blockable content, show “Let’s try a different story” and don’t count as used | Per overview “What to Do if AI Generates Bad Content” |
| 3.3.3 | Empty library, first-time user: clear CTAs “Create your first story” | Onboarding copy |
| 3.3.4 | Network/offline: friendly message and retry | No silent failures |

**Checkpoint**: Key failure modes handled without dead-ends.

---

### 3.4 Analytics & Emails

| # | Task | Notes |
|---|------|--------|
| 3.4.1 | Instrument events: sign_up, story_created, story_completed, parent_notes_opened, feedback, subscription_started | PostHog or Mixpanel; no session recording (COPPA) |
| 3.4.2 | Trial reminder emails (Day 5, Day 6, Day 7): optional with Resend or SendGrid | Short, one CTA |
| 3.4.3 | Define success metrics dashboard (from overview): completion rate, thumbs up, trial conversion) | For post-launch review |

**Checkpoint**: Key events tracked; optional emails sent.

---

### 3.5 Landing Page & Onboarding

| # | Task | Notes |
|---|------|--------|
| 3.5.1 | Public landing page: problem, solution, “Start free trial” → sign up | No login required |
| 3.5.2 | Post-signup: “You have 7 days of unlimited stories” + “Create your first story” | Single primary CTA |
| 3.5.3 | Optional: 2–3 step onboarding (pick age range, pick a lesson) then “Create story” | Keep minimal |

**Checkpoint**: New user can land, sign up, and create first story without confusion.

---

### 3.6 Beta Launch

| # | Task | Notes |
|---|------|--------|
| 3.6.1 | Deploy to Vercel; env and DB production-ready; Stripe live mode | Domain and SSL |
| 3.6.2 | Invite 50–100 beta families (waitlist or direct invite) | Track signups and story counts |
| 3.6.3 | Collect feedback (in-app + optional survey); log “repetitive” and “off-lesson” flags | Tune prompts from feedback |
| 3.6.4 | Fix P0 bugs; document P1 backlog (multi-chapter, tracking, etc.) | Per overview P1 list |

**Checkpoint**: Beta is live; first paying users and feedback loop in place.

---

### Phase 3 Summary Checklist

- [ ] Trial countdown and upgrade prompts
- [ ] Stripe checkout and webhooks; subscription status correct
- [ ] Error and edge cases handled
- [ ] Analytics and optional trial emails
- [ ] Landing page and onboarding
- [ ] Deployed; beta families invited

**Go/no-go**: Ready for public launch or extended beta.

---

## Work Stream Overview (Parallel Where Possible)

| Stream | Phase 1 | Phase 2 | Phase 3 |
|--------|---------|---------|---------|
| **Foundation** | 1.1 Setup; 1.2 Style guide; 1.3 User flow; 1.4 Auth; 1.5 Trial | — | — |
| **Prompts & AI** | 1.6–1.8 Prompts, Create, Generate | 2.2 Image; 2.3 Notes | 3.3 Content filter |
| **UX** | 1.9 Reader | 2.1 Library, 2.4 Feedback, 2.5 Mobile | 3.1 Trial UI, 3.5 Landing |
| **Payments** | 1.5 Stub | — | 3.2 Stripe, 3.1 Paywall |
| **Launch** | — | — | 3.4 Analytics, 3.6 Beta |

---

## P0 vs P1 Quick Reference

**P0 (must have for beta)**  
- 7-day trial → $9.99/mo or $79.99/yr  
- Story generation &lt;10s  
- One character illustration per story  
- Story library + favorites  
- Parent notes with coaching tips  
- Mobile-responsive PWA  
- 12 lesson categories  
- Feedback (thumbs, flags)  

**P1 (after launch)**  
- Multi-chapter story arcs  
- Parent journey tracking (“You’ve practiced 8 Big Feelings stories”)  
- Advanced customization (direction, boundaries)  
- Voice input for character name  
- Audio narration  
- Parent voice cloning (premium)  

---

## MVP Assets to Reuse (from overview)

- **Prompt content**: Master system prompt + 12 lesson themes → move into `/prompts` markdown.
- **Product structure**: 12 lessons, age ranges 3–4 / 5–6, challenge levels → config or constants.
- **Story shape**: Segments, choices, parent notes → DB schema and reader UI.
- **UX patterns**: Create → Read → Choices → Parent notes → Feedback → Library.

Do **not** copy Replit stack, old auth, or freemium logic.

---

## Principles (from overview)

1. **Parent is user; child is beneficiary** — Design for exhausted parents.  
2. **Connection over consumption** — Read-aloud, co-creative.  
3. **Simplicity** — Fewer fields and steps.  
4. **Quality over quantity** — One great story > ten mediocre.  
5. **Speed is a feature** — &lt;10s generation.  
6. **Prompts are product** — Editable, versioned, A/B testable.  
7. **Data minimalism** — Parent account; minimal child data (COPPA).

---

## Next Immediate Actions

1. **If starting from zero**: Do 1.1.1–1.1.4 (project + DB), then 1.2.1–1.2.4 (style guide), then 1.3.1–1.3.4 (user flow doc), then 1.4.1–1.4.4 (auth).  
2. **If you have MVP prompts**: Do 1.6.1–1.6.4 (editable prompts) and 1.8.1–1.8.4 (AI) in parallel with 1.7.  
3. **After Phase 1**: Run one full flow (sign up → create story → read → finish), then start Phase 2.

Update this plan as you complete checkpoints or change scope. Keep [SPARKWISE_PROJECT_OVERVIEW_1.md](./SPARKWISE_PROJECT_OVERVIEW_1.md) as the product and vision source of truth.
