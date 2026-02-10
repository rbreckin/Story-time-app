# Spark-Wise: PM-Friendly Delivery List

**For:** Product manager (you)  
**Purpose:** One list of discrete tasks so you always know what we're building, what "done" looks like, and where to look if something breaks.  
**Technical plan:** [SPARKWISE_PROJECT_PLAN.md](./SPARKWISE_PROJECT_PLAN.md)  
**Product vision:** [SPARKWISE_PROJECT_OVERVIEW_1.md](./SPARKWISE_PROJECT_OVERVIEW_1.md)

---

## How to Use This List

- **One task = one deliverable.** We do them in order. After each task we update the [Build Log](#build-log) at the bottom.
- **"How we know it's done"** is either:
  - **You verify:** You can test it yourself (e.g. click something, see a screen).
  - **I verify:** I run checks and tell you in plain English (e.g. "Database is connected; here's what that means").
- **"If it breaks"** points you (or an engineer/agent) to what to check. The Build Log will have the exact files and steps from when we did the task.

---

## Phase 1: Foundation (Weeks 1–2)

*Goal: App runs locally, you can sign up, create one story, and read it with choices. No payments or polish yet.*

---

### Task 1: App runs locally

| | |
|---|---|
| **What we built** | A working app you can open in the browser. The project has the right structure (Next.js, TypeScript, Tailwind) and folders for app code, components, and prompts. |
| **Where it lives** | Project folder (e.g. `sparkwise-app/`). Key files: `package.json`, `next.config.js`, `src/app/page.tsx`, `src/app/layout.tsx`. |
| **How we know it's done** | **You:** Open the app in the browser (e.g. http://localhost:3000) and see a page. **I:** Confirm the dev server runs and the build succeeds. |
| **If it breaks** | Check Build Log Task 1. Run `npm install` then `npm run dev` from the project folder. If the port is in use or the page is blank, see the log for what we set up. |

---

### Task 2: Database is set up and connected

| | |
|---|---|
| **What we built** | A database (PostgreSQL) and a schema that can store users, stories, and subscriptions. No UI yet—just the backend ability to save and read data. |
| **Where it lives** | Database: Supabase (URL in `.env` as `DATABASE_URL`). Schema: `prisma/schema.prisma`. Config: `.env.example` (template; no real secrets in the repo). Same Supabase project for web and future iOS/Android. |
| **How we know it's done** | **I verify:** I run the migration and a quick connection test, then tell you "Database is set up; we can store users and stories." **You:** No action needed for this task. |
| **If it breaks** | Check Build Log Task 2. Confirm `.env` has the correct database URL. Re-run migrations if the schema changed. |

---

### Task 3: Style guide doc exists

| | |
|---|---|
| **What we built** | One document that defines how the app should look: colors, fonts, spacing, and patterns for buttons, story text, and choice buttons. So we can change design in one place later. |
| **Where it lives** | `DESIGN_SYSTEM.md` or `docs/style-guide.md` in the repo. |
| **How we know it's done** | **You:** Open the doc and see sections for colors, typography, and components. **I:** Confirm the doc exists and later UI tasks reference it. |
| **If it breaks** | N/A (it's a doc). If design feels inconsistent later, open this doc and update it first, then ask for UI to be aligned to it. |

---

### Task 4: User flow doc exists

| | |
|---|---|
| **What we built** | One document that describes the path through the app: Landing → Sign up → Create story → Read story → Parent notes → Library or Create another. Includes branches (e.g. trial ended → paywall). |
| **Where it lives** | `USER_FLOW.md` or `docs/user-journey.md` in the repo. |
| **How we know it's done** | **You:** Open the doc and see the happy path and decision points (trial vs paid, first-time vs returning). **I:** Confirm the doc exists and that we'll build routes to match it. |
| **If it breaks** | N/A (it's a doc). If we add or change a screen, edit this doc first, then implement so the app stays in sync. |

---

### Task 5: You can sign up and sign in

| | |
|---|---|
| **What we built** | Sign up and sign in with email and password (no credit card). After sign-in, you can reach a protected "Create story" area; if not signed in, you're redirected to sign-in. |
| **Where it lives** | Auth: Supabase Auth. UI: sign-up and sign-in pages. Protected routes: dashboard / create story. User record in the database linked to trial/subscription fields. Same auth for web and future iOS/Android. |
| **How we know it's done** | **You:** Create an account, sign out, sign back in. Then open "Create story" (or dashboard)—you should see it when signed in and be redirected when signed out. **I:** Confirm auth and DB are wired and the app knows who the user is. |
| **If it breaks** | Check Build Log Task 5. Confirm Supabase Auth keys in `.env` (e.g. `SUPABASE_URL`, `SUPABASE_ANON_KEY`). If redirects are wrong, refer to USER_FLOW.md and the route list in the log. |

---

### Task 6: Backend knows "trial" (7 days, no card)

| | |
|---|---|
| **What we built** | Logic that says: "This user signed up on X date, so they're in trial until X+7 days; no credit card required." The app can answer "Is this user in trial?" and "How many days left?" (No UI for this yet.) |
| **Where it lives** | Backend helpers (e.g. `lib/trial.ts` or in API routes). Constants: 7-day trial. User record has `trialStartsAt` (or similar). |
| **How we know it's done** | **I verify:** I call the logic with a test user and confirm it returns "in trial" and "X days left." I tell you "Trial logic works; we'll use it for paywall and Stripe later." **You:** No action needed for this task. |
| **If it breaks** | Check Build Log Task 6. Confirm user has a trial start date in the DB. Re-run the helper with a test user to see what it returns. |

---

### Task 7: You can open "Create story" and submit the form

| | |
|---|---|
| **What we built** | A "Create story" form where you pick age range (3–4 or 5–6), lesson (all 12 categories), and character name. Optional: challenge level. When you submit, the app saves the choices and is ready to call the AI (next task). |
| **Where it lives** | Create story page (e.g. `/dashboard/create` or `/create`). Form components. API or server action that saves the story request. |
| **How we know it's done** | **You:** Sign in, open Create story, fill age + lesson + character name, submit. You should see a "Generating…" or next step (even if story isn't ready yet). **I:** Confirm the request is saved and has everything needed for the AI (age, lesson, character). |
| **If it breaks** | Check Build Log Task 7. Confirm you're signed in and the create-story route exists. If the form doesn't submit, check the API/route that receives the form. |

---

### Task 8: Stories are generated by AI and saved

| | |
|---|---|
| **What we built** | When you click Create, the app calls OpenAI (GPT-4o) with the prompts we defined, gets back a story in 3 segments with 2 choices between them, and saves it to the database linked to your account. |
| **Where it lives** | API route (e.g. `/api/stories/create`). Prompt files in `/prompts`. Database: stories table with segments and choices. |
| **How we know it's done** | **You:** Create a story; within ~10–30 seconds you see a result (e.g. "Story ready" or you're taken to the reader). **I:** Confirm one full create → story saved in DB with 3 segments and 2 choice points; confirm prompts are loaded from files, not hardcoded. |
| **If it breaks** | Check Build Log Task 8. Confirm OpenAI API key in `.env`. Check prompt files exist under `/prompts`. If stories are empty or wrong shape, check the API that parses the AI response. |

---

### Task 9: You can read a story (segments + choices)

| | |
|---|---|
| **What we built** | A story reader: you see segment 1, then two choices. When you tap a choice, you see segment 2, then two choices, then segment 3 and "Story complete." Then links to "Parent notes" and "Create another." Optional: parent prompt between segments ("Ask your child: What do you think will happen?"). |
| **Where it lives** | Story reader page (e.g. `/story/[id]`). Components for segment text and choice buttons. Uses the story data from the DB. |
| **How we know it's done** | **You:** Create a story, then open it. Read segment 1, tap a choice, see segment 2, tap a choice, see segment 3 and "Story complete." Tap "Parent notes" or "Create another." **I:** Confirm the reader uses the saved segments/choices and doesn't regenerate. |
| **If it breaks** | Check Build Log Task 9. Confirm the story in the DB has 3 segments and 2 choice sets. If the reader is blank or choices don't advance, check the reader component and the story ID in the URL. |

---

**Phase 1 done when:** You can sign up, sign in, create one story, read it with choices, and see "Story complete" with next steps. Style guide and user flow docs exist. Trial logic works in the backend. No payments or library yet.

---

## Phase 2: Core Features (Weeks 3–4)

*Goal: Library, favorites, one character image per story, parent notes, feedback, fast generation, mobile-friendly.*

---

### Task 10: You can see a list of your stories and favorite them

| | |
|---|---|
| **What we built** | A "Library" (or "My stories") page that lists your stories (newest first). Each story has a favorite toggle. You can filter by "All" or "Favorites." Tapping a story opens the reader (re-read; no new generation). |
| **Where it lives** | Library page (e.g. `/library`). Favorites stored in DB. Same reader as Task 9. |
| **How we know it's done** | **You:** Open Library, see your stories, toggle a favorite, filter by Favorites, open a story and re-read it. **I:** Confirm list and favorites load from DB. |
| **If it breaks** | Check Build Log Task 10. Confirm stories are linked to the signed-in user. If the list is empty, check the API that fetches stories for the user. |

---

### Task 11: Every new story has one character illustration

| | |
|---|---|
| **What we built** | After the story text is generated, the app generates one character image (Stable Diffusion via Replicate), stores it, and shows it in the reader. If the image fails, we show a placeholder so the story still works. |
| **Where it lives** | Image generation: Replicate API. Storage: Supabase Storage; URL saved on the story. Reader: shows image (or placeholder). |
| **How we know it's done** | **You:** Create a new story; when it's ready, you see an illustration (or a placeholder) in the reader. **I:** Confirm image is generated and stored; confirm fallback when image fails. |
| **If it breaks** | Check Build Log Task 11. Confirm Replicate and Supabase (storage) keys in `.env`. If images never load, check the image API and Supabase Storage; reader should still show placeholder. |

---

### Task 12: Every story has parent notes (skill, tips, framework)

| | |
|---|---|
| **What we built** | After each story, the app generates "Parent notes": what skill the child practiced, 2–3 real-life tips, and the framework name. You see this on a Parent notes screen and from the library. |
| **Where it lives** | Notes generated with AI (same or follow-up request); stored with the story. Parent notes page or section (e.g. `/story/[id]/notes` or a modal). Linked from reader and library. |
| **How we know it's done** | **You:** Finish a story, open Parent notes—see skill, tips, and framework. Open the same story from the library and open notes again—same content. **I:** Confirm notes are generated and stored per story. |
| **If it breaks** | Check Build Log Task 12. If notes are missing, check the AI step that generates them and the field we save on the story. |

---

### Task 13: You can give feedback (thumbs up/down and report)

| | |
|---|---|
| **What we built** | After parent notes: "How was this story?" with Thumbs up / Thumbs down. Optional "Report this story" with options (e.g. Inappropriate, Off-lesson, Repetitive, Too complex/simple). Then "Create another" or "View library." |
| **Where it lives** | Feedback UI on the parent notes screen or after it. Stored per story in DB (no PII). |
| **How we know it's done** | **You:** After a story, tap thumbs up or down (and optionally report). Then go to Create another or Library. **I:** Confirm feedback is saved and can be used for tuning. |
| **If it breaks** | Check Build Log Task 13. Confirm feedback is sent to the API and written to the story record. |

---

### Task 14: Story generation under ~10 seconds and app works on phone

| | |
|---|---|
| **What we built** | Story generation optimized so most requests finish in under 10 seconds. App layout works on phone and tablet (responsive, touch-friendly). Optional: "Add to Home Screen" (PWA). |
| **Where it lives** | API: timeout and model settings. Front-end: responsive layout and touch targets. Optional: PWA manifest and service worker. |
| **How we know it's done** | **You:** Create a story on your phone; it should feel fast and buttons should be easy to tap. **I:** Measure generation time (e.g. 95th percentile under 10s) and confirm responsive breakpoints. |
| **If it breaks** | Check Build Log Task 14. If generation is slow, check API and model; if layout is broken on mobile, check Tailwind breakpoints and touch targets. |

---

**Phase 2 done when:** Library with favorites, one image per story (or placeholder), parent notes, feedback, faster generation, and mobile-friendly. Ready to add payments and launch prep.

---

## Phase 3: Launch Readiness (Weeks 5–6)

*Goal: Trial countdown, payments, upgrade prompts, landing page, analytics, beta launch.*

---

### Task 15: You see trial countdown and hit paywall when trial ends

| | |
|---|---|
| **What we built** | UI shows "X days left in your trial." Day 5–6: gentle reminder; Day 7: stronger prompt when creating a story. When trial ends, you can't create new stories until you subscribe; you see an upgrade CTA. |
| **Where it lives** | Banner/header using trial days left. Modal or block on create-story when trial ended. Uses the trial logic from Task 6. |
| **How we know it's done** | **You:** With a test account in trial, see the days-left message. (We can simulate "trial ended" to see the paywall.) **I:** Confirm trial state is read from backend and paywall blocks creation when trial is over. |
| **If it breaks** | Check Build Log Task 15. Confirm trial helpers and user's trial end date. If paywall doesn't show, check the condition that gates story creation. |

---

### Task 16: You can pay (subscribe) and the app knows you're paid

| | |
|---|---|
| **What we built** | "Upgrade" flow: you go to Stripe Checkout, pay $9.99/month or $79.99/year. On success, the app marks you as paid and you can create stories again. Optional: "Manage subscription" (Stripe Customer Portal). |
| **Where it lives** | Stripe: products and checkout. Our app: success/cancel return URLs, webhook that updates subscription status in DB. |
| **How we know it's done** | **You:** Hit paywall, click Upgrade, complete test payment (Stripe test mode). Return to app; you can create stories. **I:** Confirm webhook updates the user's subscription status and access is granted. |
| **If it breaks** | Check Build Log Task 16. Confirm Stripe keys (test/live) and webhook URL. If payment succeeds but app still blocks, check webhook and the field we use for "is paid." |

---

### Task 17: Errors and edge cases don't leave you stuck

| | |
|---|---|
| **What we built** | If story generation fails: "Something went wrong. Try again?" (and we don't count it against trial). If content is blocked: "Let's try a different story." Empty library: "Create your first story." Network/offline: friendly message and retry. |
| **Where it lives** | Error handling in the create-story API and in the UI. Content filter before showing a story. Empty states and retry buttons. |
| **How we know it's done** | **You:** Simulate a failure (e.g. disconnect network during generation) and see a clear message and retry. Open app with no stories and see a clear CTA. **I:** Confirm errors are caught and messages are safe for kids/parents. |
| **If it breaks** | Check Build Log Task 17. Confirm error boundaries and API error handling. If users get a blank screen, add a fallback message. |

---

### Task 18: We can measure usage (events)

| | |
|---|---|
| **What we built** | Key events are sent to an analytics tool (e.g. PostHog or Mixpanel): sign_up, story_created, story_completed, parent_notes_opened, feedback, subscription_started. No session recording (COPPA). Optional: trial reminder emails (Day 5, 6, 7). |
| **Where it lives** | Analytics: event calls in the app; dashboard in the tool. Optional: Resend/SendGrid for emails. |
| **How we know it's done** | **I verify:** I trigger each event and confirm it appears in the analytics tool. I tell you "Events are set up; here's how to view them." **You:** Optional: open the analytics dashboard and see a test event. |
| **If it breaks** | Check Build Log Task 18. Confirm API key and project for the analytics tool. If events are missing, check where we call the tracking function. |

---

### Task 19: Landing page and onboarding

| | |
|---|---|
| **What we built** | Public landing page: problem, solution, "Start free trial" → sign up. After sign-up: "You have 7 days of unlimited stories" and "Create your first story." Minimal steps so you can land, sign up, and create a story without confusion. |
| **Where it lives** | Landing page (e.g. `/`). Post-sign-up page or redirect to dashboard with onboarding message. |
| **How we know it's done** | **You:** Open the app logged out, see the landing page, click Start free trial, sign up, see the 7-day message and Create your first story. **I:** Confirm the path matches USER_FLOW.md. |
| **If it breaks** | Check Build Log Task 19. Confirm routes for `/` and post-sign-up. If the flow is confusing, compare to USER_FLOW.md and onboarding copy. |

---

### Task 20: Beta is live and we're collecting feedback

| | |
|---|---|
| **What we built** | App deployed on Vercel, with production Supabase (database + auth + storage) and Stripe (live or test). We invite 50–100 beta families. We collect in-app feedback (thumbs, flags) and optionally a short survey. We document P1 backlog (e.g. multi-chapter, tracking). Same stack supports future iOS/Android apps. |
| **Where it lives** | Production URL. Invite list or waitlist. Feedback in DB and/or survey tool. P1 list in Build Log or a separate doc. |
| **How we know it's done** | **You:** Open the live URL, sign up, create a story, and complete the flow. Invite a few test users. **I:** Confirm deploy, env, and DB; confirm feedback is stored and we can tune prompts from flags. |
| **If it breaks** | Check Build Log Task 20. Confirm env vars and Stripe mode for production. If deploy fails, check build logs and migration status. |

---

**Phase 3 done when:** Trial countdown and paywall work, payments work, errors are handled, events are tracked, landing and onboarding are live, and beta users are invited. You have a reference for what we built and where to look when things break.

---

## Build Log

*Fill this in as we complete each task. That way you always have a single place to look when something breaks.*

| Task | Date completed | What we did (short) | Key files / places | How to verify again | If it breaks, check |
|------|----------------|---------------------|--------------------|----------------------|----------------------|
| 1 | 2025-02-09 | Added folder structure (src/components, src/lib, prompts), .env.example, README; ran npm install, prisma generate, npm run build. | sparkwise-app: package.json, next.config.js, src/app/page.tsx, layout.tsx, src/components/, src/lib/, prompts/, .env.example, README.md | npm install; copy .env.example to .env, set DATABASE_URL; npx prisma generate; npm run dev; open http://localhost:3000 | npm install and npm run dev from sparkwise-app/; if port in use try another port; if page blank check browser console |
| 2 | 2025-02-10 | Supabase PostgreSQL connected; ran prisma db push; schema (User, Story, Segment) in sync. | sparkwise-app/.env (DATABASE_URL), prisma/schema.prisma, Supabase dashboard | Run npx prisma db push from sparkwise-app; confirm "in sync" | Confirm .env has pooler URI (port 6543); re-run prisma db push if schema changed |
| 3 | | | | Open DESIGN_SYSTEM.md | |
| 4 | | | | Open USER_FLOW.md | |
| 5 | | | | Sign up, sign in, open Create story | |
| 6 | | | | (I verify) | |
| 7 | | | | Submit create-story form | |
| 8 | | | | Create story → see result | |
| 9 | | | | Read story, tap choices, see complete | |
| 10 | | | | Open Library, favorite, re-read | |
| 11 | | | | New story has image or placeholder | |
| 12 | | | | Open Parent notes after story | |
| 13 | | | | Thumbs up/down, report | |
| 14 | | | | Create on phone; fast load | |
| 15 | | | | See trial countdown; simulate paywall | |
| 16 | | | | Upgrade, pay, create again | |
| 17 | | | | Trigger error; see message | |
| 18 | | | | (I verify events in tool) | |
| 19 | | | | Land → sign up → first story | |
| 20 | | | | Live URL; invite users | |

---

*When something breaks:* Find the task number above, then look at "Key files / places" and "If it breaks, check" for that task. Use the technical plan ([SPARKWISE_PROJECT_PLAN.md](./SPARKWISE_PROJECT_PLAN.md)) for implementation details; use this doc for what we delivered and how to verify it.
