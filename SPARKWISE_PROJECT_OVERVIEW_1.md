# Spark-Wise: Master Project Overview

**Version**: 1.0  
**Last Updated**: February 2026  
**Status**: Rebuilding from validated MVP → Production-ready v1.0

---

## 🎯 The Problem We're Solving

### Parent Pain Point
Parents know their kids (ages 3-6) learn best through stories and repetition. Toddlers constantly beg for "one more story," especially at bedtime. But most parents either:
- Can't invent engaging, age-appropriate stories on the spot
- Don't have the energy or creativity after long days
- Feel guilty about using screens/passive content
- Want to teach emotional skills but don't know how

### Why Current Solutions Fail

| Solution | What's Wrong |
|----------|--------------|
| **Making up stories** | Requires creativity and energy parents don't have at 8pm |
| **Reading same books** | Kids get bored, parents get bored, no customization |
| **ChatGPT / AI generators** | Generic, soulless, no pedagogical grounding, repetitive |
| **YouTube / Tablets** | Passive consumption, screen guilt, no parent-child connection |
| **Audio devices (Yoto, Toniebox)** | Passive, not personalized, expensive hardware |

### The Core Insight
**Parents want to be present with their kids AND need help being creative.**  
They don't want to hand kids to a screen. They want tools that make *them* better parents.

---

## 💡 Our Solution

**Spark-Wise turns bedtime into a co-creative learning experience.**

Parents choose a social-emotional skill (big feelings, sharing, persistence, etc.), customize a character, and get an interactive story they can read aloud in 3-7 minutes. The child makes choices that shape what happens next. The parent gets concrete tips for bringing the lesson into real life.

### The Magic Triangle

```
    PARENT INTENT
    (picks the lesson)
          ↓
    CHILD AGENCY ←→ PEDAGOGICAL GROUNDING
  (makes choices)    (research-backed frameworks)
```

**This is NOT**:
- ❌ A generic story generator
- ❌ A passive content library
- ❌ A screen replacement for kids
- ❌ A curriculum for academics (ABCs, math)

**This IS**:
- ✅ A co-creative tool for parents and kids
- ✅ A lightweight parenting coach
- ✅ A way to practice emotional skills through stories
- ✅ Read-aloud optimized (parent reads, child chooses)

---

## 👥 Who This Is For

### Primary User: "Exhausted Emma"
- Working parent, 1-2 kids ages 3-6
- Values child development but is time-poor
- Wants to be a "good parent" but doesn't have bandwidth for elaborate activities
- Willing to pay $10/month for tools that make parenting easier AND feel good about using
- Skeptical of generic AI tools but trusts research-backed approaches
- Reads parenting books but struggles to apply them in real moments

### Secondary User: "Intentional Ian"
- Stay-at-home parent or highly engaged co-parent
- Deeply interested in child development (follows Dr. Becky, Janet Lansbury, etc.)
- Wants tools aligned with Whole-Brain Child, Positive Discipline, etc.
- Will pay for premium tools that reflect their values
- Likely to evangelize if product matches their parenting philosophy

---

## 🏆 What Makes Us Different (Our Moat)

### 1. Prompt Engineering System (The Secret Sauce)
We've invested 100+ hours in AI prompt engineering that produces stories that:
- Feel natural when read aloud (rhythm, contractions, vivid language)
- Are age-appropriate (different complexity for 3-4 vs 5-6)
- Teach specific skills (not just "be nice")
- Don't feel repetitive (variety constraints built in)
- Have genuine cause-and-effect (not random plot drift)

**This is not something competitors can copy easily.** It requires deep understanding of:
- Child development (what 4-year-olds can actually understand)
- Storytelling craft (what makes a good read-aloud)
- AI systems (how to constrain and guide LLMs)
- Pedagogical frameworks (Whole-Brain Child, Growth Mindset, SEL)

### 2. Pedagogical Grounding
Every story is informed by research-backed frameworks:
- **Whole-Brain Child** (Siegel & Bryson): Emotional integration, name to tame
- **Growth Mindset** (Carol Dweck): Effort over outcome, learning from mistakes
- **SEL** (CASEL): Self-awareness, self-management, social awareness
- **Emotion Coaching** (Dr. Becky Kennedy): Validating feelings, separating feelings from behavior
- **Positive Discipline**: Firm and kind, problem-solving over punishment

### 3. Parent Coaching Built In
After each story, parents get:
- What skill the child practiced
- 2-3 concrete real-life tips
- Coaching prompts to use during the story ("Ask your child: What would you do?")

This extends learning beyond the screen and builds parent confidence.

### 4. Interactive Co-Creation
Kids don't passively consume—they make choices that shape the story. Parents don't just "turn on content"—they read aloud and engage. This creates connection, not isolation.

---

## 📊 Success Metrics

### Product-Market Fit Signals
- ✅ Parents complete 3+ stories in their first week (engagement)
- ✅ Parents return for story #6+ after trial ends (retention)
- ✅ Parents upgrade to paid at end of trial (conversion)
- ✅ Parents report using tips from Parent Notes in real life

### Target Metrics (3 months post-launch)
| Metric | Target | Why It Matters |
|--------|--------|----------------|
| **Trial-to-paid conversion** | 25%+ | Industry standard is 10-15%; we should beat this if value is clear |
| **Week 1 retention** | 60%+ | Parent reads at least 1 story in week 2 |
| **Story completion rate** | 80%+ | Parents finish stories they start |
| **Parent Notes engagement** | 40%+ | Parents open the notes after finishing |
| **Story generation time** | <10s (95th percentile) | Speed is critical for maintaining magic |
| **Thumbs up rate** | 80%+ | Story quality measure |
| **"Repetitive" flags** | <5% | Anti-repetitiveness is working |

---

## 💰 Business Model

### 1-Week Free Trial → $9.99/month or $79.99/year

**Trial Experience**:
- ✅ Unlimited stories for 7 days
- ✅ Full access to all 12 lesson categories
- ✅ All features (library, illustrations, parent notes)
- ✅ No credit card required to start
- ✅ Clear upgrade prompts on days 5, 6, 7

**Paid Subscription Includes**:
- Unlimited stories
- Full story library with favorites
- Character illustrations
- Enhanced parent notes
- Multi-chapter story arcs (coming soon)
- Priority support

**Why This Model Works**:
1. Parents who experience real value will pay (if they don't, product isn't good enough)
2. No friction of "should I upgrade?" during experience
3. Clean unit economics: $9.99/month revenue vs. ~$2-3/month AI costs for heavy users
4. Annual plan ($79.99) drives LTV and commitment
5. No freemium complexity (free tier limits create bad UX)

**Unit Economics (Realistic)**:
- Average subscriber: **40 stories/month** (2 stories × 5 nights/week)
- AI cost per story: **$0.064** (GPT-4o text + Stable Diffusion image)
- Monthly AI cost per user: **$2.56**
- With character reuse optimization: **$2.26**
- Infrastructure cost per user: **$0.64**
- **Total COGS: $2.90/month**
- **Gross margin: $7.09 (71%)**
- Target CAC: <$30 (payback in 4 months)

**Cost Breakdown per Story**:
- Text generation (GPT-4o): $0.049
- Character illustration (Stable Diffusion): $0.015
- Total: $0.064 per story

**Scale Economics**:
- 100 subscribers = $633/month profit (63% margin)
- 1,000 subscribers = $6,890/month profit (69% margin)
- 10,000 subscribers = $69,900/month profit (70% margin)

---

## 🏗️ Current Status: MVP → v1.0 Rebuild

### What We've Already Validated (The MVP)

✅ **Parents want this product**
- MVP built on Replit, tested with 20+ families
- Parents returned for multiple stories (not one-and-done)
- Kids engaged with choice mechanism
- Parent notes got positive feedback
- Stories felt personal and relevant (not generic AI slop)

✅ **The prompt engineering works**
- Stories are fun to read aloud
- Language is age-appropriate
- Lessons come through clearly
- Not overly repetitive (though room for improvement)

✅ **The UX flow is right**
- Pick lesson → customize character → read with choices → parent notes
- Simple enough for exhausted parents
- Engaging enough for curious kids

### Why We're Rebuilding

❌ **MVP limitations we must fix**:
1. **Slow generation** (30+ seconds) - kills the magic
2. **Unclear monetization** (freemium complexity)
3. **No visual appeal** (text-only, no character images)
4. **Basic library** (no favorites, poor organization)
5. **Replit tech stack** (not scalable, hard to iterate)

### What We're Building Now (v1.0)

**Goal**: Production-ready app we can ship to 100+ beta families, then launch publicly.

**Timeline**: 6 weeks from kickoff to beta launch

**P0 Features** (Must Have):
1. ✅ 1-week free trial → paid subscription ($9.99/month or $79.99/year)
2. ✅ Story generation in <10 seconds
3. ✅ Character illustrations (one per story)
4. ✅ Story library with favorites
5. ✅ Enhanced parent notes with coaching tips
6. ✅ Mobile-responsive web app (PWA)
7. ✅ Core lesson categories (12 total)
8. ✅ Feedback system (thumbs up/down, flags)

**P1 Features** (Nice to Have, post-launch):
- Multi-chapter story arcs
- Parent journey tracking ("You've practiced 8 Big Feelings stories this month")
- Advanced customization (story direction, boundaries)
- Voice input for character names
- Audio narration (AI reads story aloud)
- Parent voice cloning (premium feature)

**Anti-Goals** (What We're NOT Building):
- Social features (no sharing feeds, comments, profiles)
- Free tier with limits (trial is better)
- Generic story generator (we're focused on lessons)
- Curriculum replacement (not teaching ABCs/math)
- Multiple child profiles (parent is the account holder for COPPA compliance)

---

## 🎨 Core Product Experience

### User Flow (Happy Path)

```
1. SIGN UP
   ↓
   [Email + password, no credit card]
   ↓
   "You have 7 days of unlimited stories!"

2. CREATE FIRST STORY
   ↓
   Step 1: Pick age range (3-4 or 5-6)
   Step 2: Pick lesson (Big Feelings, Sharing, etc.)
   Step 3: Name character ("Leo")
   Step 4: [Optional] Customize (challenge level, additional characters)
   ↓
   [Story generates in <10 seconds]

3. READ STORY
   ↓
   Segment 1 (2-3 minutes read-aloud)
   ↓
   CHOICE: "Does Leo take a deep breath, or ask for help?"
   ↓
   [Child taps choice]
   ↓
   [Parent prompt: "Ask your child: What do you think will happen next?"]
   ↓
   Segment 2 (2-3 minutes)
   ↓
   CHOICE: "Does Leo try again, or take a break?"
   ↓
   [Child taps choice]
   ↓
   Segment 3 (2-3 minutes)
   ↓
   "Story Complete!"

4. PARENT NOTES
   ↓
   - What they practiced: "Leo practiced naming big feelings and asking for help"
   - Real-life tips:
     • "Tonight, if your child gets upset, try naming the feeling first"
     • "Validate the feeling before problem-solving"
   - Framework: "Whole-Brain Child: Name it to tame it"
   ↓
   [Thumbs up / Thumbs down feedback]
   ↓
   "Create Another Story" or "View Library"

5. TRIAL COUNTDOWN
   ↓
   Day 5: Banner "2 days left in your trial"
   Day 6: Modal "1 day left - upgrade to keep your stories"
   Day 7: Modal on story creation "Trial ends today - subscribe to continue"
   ↓
   [User subscribes or trial expires]

6. PAID SUBSCRIBER
   ↓
   Unlimited stories forever
   Full library access
   Enhanced parent notes
```

---

## 📚 The 12 Core Lesson Categories

Each category maps to specific developmental frameworks and real parent pain points:

| # | Lesson | What We Teach | Framework |
|---|--------|---------------|-----------|
| 1 | **Big Feelings** | Managing frustration, anger, sadness; naming emotions; calming strategies | Whole-Brain Child, Emotion Coaching |
| 2 | **Trying Again / Persistence** | Growth mindset; learning from mistakes; celebrating effort | Growth Mindset, Whole-Brain Child |
| 3 | **Sharing & Turn-Taking** | Fairness, patience, cooperative play | SEL, Whole-Brain Child |
| 4 | **Brave Tries** | Trying new things; facing fears; courage | Whole-Brain Child, Growth Mindset |
| 5 | **Making Friends / Kindness** | Empathy; noticing others' feelings; prosocial behavior | SEL, Whole-Brain Child |
| 6 | **Apologies & Making Up** | Taking responsibility; genuine apologies; repairing relationships | Positive Discipline, Emotion Coaching |
| 7 | **Asking for Help** | Self-advocacy; recognizing limits; vulnerability is strength | SEL, Secure Attachment |
| 8 | **Bedtime & Transitions** | Managing goodbyes; ending playtime; routines | Whole-Brain Child, Secure Attachment |
| 9 | **Sibling Dynamics** | Managing jealousy; conflict resolution; celebrating siblings | SEL, Positive Discipline |
| 10 | **I Can Do It Myself!** | Scaffolded autonomy; celebrating joint accomplishment | Positive Discipline, Growth Mindset |
| 11 | **Honesty & Truthfulness** | Telling truth even when scared; owning mistakes | Positive Discipline, Emotion Coaching |
| 12 | **Noticing Good Things** | Authentic appreciation; gratitude | SEL, Positive Psychology |

**Note**: The lesson category definitions and prompt engineering system are in separate files that can be easily updated without touching core application code.

---

## 🔧 Technical Approach

### Tech Stack (Recommended)

**Frontend**:
- React + TypeScript (mobile-first responsive design)
- Tailwind CSS (rapid UI development)
- Vite (fast builds)
- React Router (navigation)

**Backend**:
- Next.js API routes OR Express + Node.js
- PostgreSQL (user data, stories, subscriptions)
- Prisma or Drizzle ORM (type-safe database access)

**AI Model Selection** (Critical Decision):

**Story Generation - Use GPT-4o**:
- Best instruction following for complex prompts
- Most natural read-aloud voice and rhythm
- Consistent quality across age ranges (3-4 vs 5-6)
- Handles pedagogical frameworks well
- Cost: $0.049 per story
- Pricing: $2.50/1M input tokens, $10/1M output tokens

**Alternative: Claude 3.5 Sonnet** (slightly cheaper but test quality first):
- Cost: $0.068 per story for text only
- Pricing: $3/1M input, $15/1M output
- May produce more literary, less conversational stories
- A/B test with subset of beta users

**DO NOT USE: GPT-4o Mini**:
- 70% cheaper ($0.003 per story) but quality suffers
- Stories feel more generic and formulaic
- Not worth the cost savings for your use case

**Character Images - Use Stable Diffusion**:
- Cost: $0.015 per image (via Replicate)
- Good enough quality for simple illustrations
- 75% cheaper than DALL-E 3 ($0.040)
- Can enforce consistent style with prompt engineering

**Storage & Caching**:
- Story text: Store in database (PostgreSQL on Supabase)
- Character images: Supabase Storage (URL stored in DB)
- User sessions: Supabase Auth (JWT), 7-day expiry
- Story cache: Don't regenerate completed stories

**Auth & Payments**:
- Supabase Auth (email + password). Same auth for web and future iOS/Android (Supabase SDKs).
- Stripe (subscriptions, trial management; works on web and mobile)

**Hosting & Data (chosen stack)**:
- **Vercel** (frontend + API routes). Deploy from Git; auto-scales.
- **Supabase** (PostgreSQL database + Auth + Storage). One project for web and future iOS/Android.
- **Stripe** (payments when we add paid features)

**Analytics**:
- PostHog or Mixpanel (event tracking)
- No session recording (COPPA compliance)

### Key Technical Decisions

**Why This Stack**:
1. **Fast iteration**: Vercel + Next.js deploy in 30 seconds
2. **Type safety**: TypeScript + Prisma catch bugs early
3. **Mobile-first**: Tailwind + responsive design
4. **Scalable**: Postgres (Supabase) handles millions of stories
5. **Cost-effective**: Pay only for what we use
6. **Web + future mobile**: Same Supabase backend (DB + Auth + Storage) for web and future iOS/Android; Supabase has official Swift and Kotlin SDKs

**Performance Requirements**:
- Story generation: <10 seconds (95th percentile)
- Page load: <2 seconds
- Time to interactive: <3 seconds
- Works on iOS Safari, Chrome, Firefox

**Why Editable Prompts Are Critical**:
- Prompt engineering is our moat—we need to iterate fast
- Store prompts as markdown files in `/prompts` directory
- Hot-reload changes without redeploying app
- Version control prompt changes separately from code changes
- A/B test different prompts without code changes

---

## 🎯 The Prompt Engineering System (Our Secret Sauce)

### How It Works

**Master System Prompt** (applies to all stories):
- Defines story structure: Want → Problem → Try → Learn → Ending
- Sets read-aloud voice (rhythm, contractions, vivid language)
- Enforces cause-and-effect (no random plot drift)
- Age-appropriate language (different for 3-4 vs 5-6)
- Safety guardrails (no shame, punishment, graphic content)

**Theme Blocks** (one per lesson category):
- Specific guidance for each of the 12 lessons
- Challenge level variations (Low/Medium/High emotional stakes)
- Framework touchpoints (e.g., "Show the character naming their feeling")
- Anti-repetitiveness constraints ("Generate a fresh scenario")

**User Prompt** (assembled dynamically):
```
Age range: 5-6 years old
Lesson: Big Feelings
Challenge level: Medium
Main character: Leo (a curious fox)
Additional characters: Leo's little sister Mia
Story direction: At a birthday party when something goes wrong
Topics to avoid: No yelling adults

[System generates story following master prompt + theme block]
```

### Why This System Works

1. **Consistency**: Every story follows same quality bar
2. **Flexibility**: Easy to tune individual lesson categories
3. **Transparency**: Parents can see which frameworks are used
4. **Iterability**: Update prompts without changing code
5. **A/B Testing**: Test variations without engineering work

### Critical: Prompts Must Be Editable

**Anti-Pattern** (what NOT to do):
```typescript
// ❌ BAD: Prompts hardcoded in application code
const systemPrompt = "You write stories for kids ages 3-6...";
const bigFeelingsPrompt = "The character experiences a big feeling...";
```

**Correct Pattern**:
```typescript
// ✅ GOOD: Prompts loaded from markdown files
const systemPrompt = await loadPrompt('master-system-prompt.md');
const lessonPrompt = await loadPrompt(`lessons/${lessonCategory}.md`);
```

**File Structure**:
```
/prompts/
  master-system-prompt.md          # Core story rules
  /lessons/
    big-feelings.md                # Lesson-specific guidance
    trying-again.md
    sharing.md
    ...
  /age-ranges/
    3-4-years.md                   # Age-specific constraints
    5-6-years.md
  /challenge-levels/
    low.md                         # Intensity variations
    medium.md
    high.md
```

**Why This Matters**:
- Product manager (you) can update prompts directly
- No engineering time needed for copy changes
- Prompts are version-controlled (git history)
- Easy to roll back bad changes
- Can A/B test different prompts (load different files)

---

## 🛡️ Compliance & Safety

### COPPA Compliance (Critical)

**What is COPPA?**  
Children's Online Privacy Protection Act—federal law regulating apps/websites for kids under 13.

**Our Approach**:
✅ **Parent is the account holder** (not the child)
✅ **Minimal data collection**:
  - Parent email (for account)
  - Child age range (3-4 or 5-6, not exact birthdate)
  - Story preferences (character names, lesson choices)
✅ **No child-specific identifiers** (no child accounts, no child emails)
✅ **Verifiable parental consent**: Parent creates account, agrees to terms
✅ **Clear privacy policy**: What data we collect, why, how it's used
✅ **No third-party data sharing**: AI providers only get story parameters, not child data

**What We DON'T Collect**:
❌ Child's full name as identifier
❌ Child's exact birth date
❌ Child's photos (even if we add photo upload later)
❌ Child's voice (even if we add voice input later)
❌ Child's location
❌ Any persistent identifiers for the child

### Content Safety

**AI Safety Guardrails**:
- System prompt includes: "No graphic violence, humiliation, or mean-spirited bullying"
- "Adults are safe and warm"
- "No shame or punishment"
- Content filter checks story before showing to user

**Parent Feedback Loop**:
- Every story has "Report this story" button
- Flag options: Inappropriate, Off-lesson, Repetitive, Too complex/simple
- Flagged stories reviewed by humans
- Patterns of flags trigger prompt tuning

**What to Do if AI Generates Bad Content**:
1. Block story from showing to user
2. Show "Let's try a different story" message
3. Log incident for review
4. Don't charge user's trial story count
5. Update prompts to prevent recurrence

---

## 📦 What's Already Built (MVP Assets)

### Files to Preserve from MVP

**Prompt Engineering** (`prompts.ts`):
- Master system prompt (core story rules)
- 12 theme blocks (lesson-specific guidance)
- This is 100+ hours of work—preserve this thinking

**Product Structure** (`schema.ts`):
- 12 lesson categories
- Age ranges (3-4, 5-6)
- Challenge levels (Low, Medium, High)
- Story data model (Story → Segments → Choices → Parent Notes)

**UX Patterns**:
- Story creation flow (age → lesson → character → create)
- Story reader with interactive choices
- Parent notes display
- Feedback mechanism (thumbs up/down, flags)

### What NOT to Copy

❌ Replit-specific tech stack
❌ Exact database schema (can simplify)
❌ Specific React component architecture (rebuild cleaner)
❌ Auth system (use better solution)
❌ Free tier logic (we're doing trial instead)

---

## 🚀 Next Steps

### Phase 1: Foundation (Week 1-2)
- [ ] Set up new project (Next.js + Postgres + Tailwind)
- [ ] Implement auth system (email + password)
- [ ] Set up trial timer and subscription logic (Stripe)
- [ ] Build story creation form (simple version)
- [ ] Build story reader UI
- [ ] Integrate AI for story generation (GPT-4o or Claude)
- [ ] Make prompts editable (load from markdown files)

### Phase 2: Core Features (Week 3-4)
- [ ] Story library with favorites
- [ ] Character illustrations (DALL-E 3 or SD)
- [ ] Parent notes system
- [ ] Feedback mechanism (thumbs, flags)
- [ ] Performance optimization (<10s generation)
- [ ] Mobile responsive design

### Phase 3: Polish (Week 5-6)
- [ ] Trial countdown & upgrade prompts
- [ ] Error states & edge cases
- [ ] Analytics instrumentation
- [ ] Email notifications (trial reminders)
- [ ] Landing page & onboarding
- [ ] Beta testing with 50 families

---

## 💭 Key Principles to Remember

### Product Principles

1. **Parent is the user, child is the beneficiary**  
   Design for exhausted adults, not just cute kids.

2. **Connection over consumption**  
   We strengthen parent-child bonds, not replace them.

3. **Simplicity is the strategy**  
   Every extra field, step, or decision is friction.

4. **Quality over quantity**  
   One amazing story is better than ten mediocre ones.

5. **Research-backed, not preachy**  
   Show the frameworks, don't lecture parents.

### Technical Principles

1. **Speed is a feature**  
   <10 second generation is non-negotiable.

2. **Prompts are product**  
   Make them editable, version-controlled, A/B testable.

3. **Mobile-first always**  
   Most bedtime stories happen on phones in bed.

4. **Graceful degradation**  
   If image gen fails, show placeholder. Don't block story.

5. **Data minimalism**  
   Collect only what we need, delete what we don't.

---

## 📞 Questions or Clarifications?

This document is the source of truth. If something is unclear or missing:

1. **Check the supplementary docs**:
   - Product Epics & User Stories
   - Technical Specifications
   - Prompt Engineering Guide
   - Design System

2. **Flag ambiguities early**:
   - Better to ask now than build wrong thing

3. **Iterate the docs**:
   - This is a living document
   - Update as we learn from beta testing

---

**Remember**: We've already validated that parents want this product. Now we're building the version that's fast, beautiful, and worth paying for.

Let's ship something parents love.
