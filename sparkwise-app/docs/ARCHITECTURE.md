# Spark-Wise: Architecture Overview

A visual map of every component and what it does. See [SPARKWISE_PROJECT_OVERVIEW_1.md](../SPARKWISE_PROJECT_OVERVIEW_1.md) for product vision.

---

## Chosen Stack (One Backend, Web + Future Mobile)

We use **three managed services** so we don’t manage servers or multiple backends:

| Role | Service | What it does |
|------|---------|----------------|
| **Hosting (web)** | **Vercel** | Runs the Next.js app and API routes. Deploy from Git; auto-scales. |
| **Data + Auth + Storage** | **Supabase** | PostgreSQL database, sign-up/sign-in (Supabase Auth), and file storage (character images). One project for web and future iOS/Android. |
| **Payments** | **Stripe** | Subscriptions and trial management when we add paid features. Works on web and mobile. |

**Why this combo:** Same backend (Supabase) for web and future native/cross-platform iOS and Android apps. Supabase has official SDKs for web (JS), iOS (Swift), and Android (Kotlin), so we don’t add a second backend when we add mobile.

---

## 1. High-Level Architecture (All Components)

```mermaid
flowchart TB
    subgraph user [User]
        Parent[Parent on phone or laptop]
    end

    subgraph hosting [Hosting]
        Vercel[Vercel]
        VercelNote["Next.js app + API routes"]
    end

    subgraph app [Our App]
        Browser[Browser]
        NextApp[Next.js App]
        APIRoutes[API Routes]
    end

    subgraph supabase [Supabase - Data + Auth + Storage]
        SupabaseAuth[Supabase Auth]
        AuthNote["Email + password, no child account"]
        Prisma[Prisma]
        Postgres[(PostgreSQL)]
        PrismaNote["User, Story, Segment, trial, subscription"]
        SupabaseStorage[Supabase Storage]
        StorageNote["Character images, URL in DB"]
    end

    subgraph ai [AI]
        OpenAI[OpenAI GPT-4o]
        Replicate[Replicate]
        Prompts[/prompts folder]
        OpenAINote["Story text, 3 segments, 2 choices"]
        ReplicateNote["Character image per story"]
    end

    subgraph payments [Payments]
        Stripe[Stripe]
        StripeNote["Trial 7 days, then 9.99/mo or 79.99/yr"]
    end

    subgraph analytics [Analytics]
        PostHog[PostHog or Mixpanel]
        PostHogNote["Events only, no session recording"]
    end

    Parent --> Browser
    Browser --> NextApp
    NextApp --> Vercel
    Vercel --> APIRoutes
    APIRoutes --> SupabaseAuth
    APIRoutes --> Prisma
    Prisma --> Postgres
    APIRoutes --> OpenAI
    APIRoutes --> Replicate
    APIRoutes --> Stripe
    APIRoutes --> SupabaseStorage
    NextApp --> PostHog
    OpenAI --> Prompts
```

---

## 2. What Each Component Does

| Component | What it does |
|-----------|----------------|
| **Vercel** | Hosting. Runs the Next.js app and API routes. We deploy from Git; Vercel handles scaling and CDN. |
| **Browser** | Where the parent opens the app (phone or laptop). Shows our pages. |
| **Next.js App** | The app itself: pages (Landing, Sign up, Create story, Reader, Library, Parent notes), layout, styling (Tailwind). Runs in the browser and on the server (on Vercel). |
| **API Routes** | Backend logic: create story, save user, check trial, call AI, save image URL, etc. Next.js runs these on the server (Vercel). |
| **Supabase Auth** | Sign up / sign in. We don’t store passwords; Supabase does. Tells us “who is this user?” so we can link stories and trial to them. Same auth works for web and future iOS/Android (Supabase SDKs). |
| **Prisma** | Code that talks to the database. We use it to create/read/update User, Story, Segment. No raw SQL. |
| **PostgreSQL (Supabase)** | The database. Stores users, stories, segments, trial dates, subscription status. Hosted on Supabase. One project for web and future mobile apps. |
| **OpenAI (GPT-4o)** | Generates the story text: 3 segments, 2 choices between them. We send prompts from the `/prompts` folder + user choices (age, lesson, character name). |
| **Replicate** | Generates one character illustration per story (Stable Diffusion). We store the image URL in the story (via Supabase Storage). |
| **/prompts folder** | Markdown files: master prompt, lesson prompts, age ranges. The app loads these at runtime so we can change story behavior without redeploying. |
| **Stripe** | Handles payment: 7-day trial (we enforce in app), then $9.99/mo or $79.99/yr. Webhooks tell us when someone subscribes or cancels. Works on web and mobile. |
| **Supabase Storage** | Stores character images. We save the image URL in the database; the reader loads the image from Supabase Storage. |
| **PostHog / Mixpanel** | We send events (sign_up, story_created, story_completed, etc.) so we can measure usage. No session recording (COPPA). |

---

## 3. Data Flow: Create a Story

```mermaid
sequenceDiagram
    participant Parent
    participant NextApp
    participant API
    participant Prompts
    participant OpenAI
    participant Replicate
    participant Prisma
    participant Postgres
    participant SupabaseStorage

    Parent->>NextApp: Pick age, lesson, character name
    NextApp->>API: Create story request
    API->>Prompts: Load master + lesson prompt
    Prompts-->>API: Prompt text
    API->>OpenAI: Generate story (prompt + params)
    OpenAI-->>API: 3 segments, 2 choices
    API->>Prisma: Save story + segments
    Prisma->>Postgres: Insert story, segments
    API->>Replicate: Generate character image
    Replicate-->>API: Image URL or file
    API->>SupabaseStorage: Store image
    SupabaseStorage-->>API: URL
    API->>Prisma: Update story with imageUrl
    Prisma->>Postgres: Update story
    API-->>NextApp: Story ready
    NextApp-->>Parent: Show reader
```

---

## 4. Where Things Live (Simplified)

```mermaid
flowchart LR
    subgraph repo [Your Repo]
        Code[Next.js + React code]
        Schema[prisma/schema.prisma]
        PromptsDir[/prompts]
    end

    subgraph env [.env - secrets]
        DBUrl[DATABASE_URL]
        SupabaseUrl[SUPABASE_URL]
        SupabaseAnon[SUPABASE_ANON_KEY]
        OpenAIKey[OPENAI_API_KEY]
        StripeKey[STRIPE_SECRET_KEY]
    end

    subgraph external [External Services]
        VercelHost[Vercel - hosting]
        SupabaseSvc[Supabase - DB + Auth + Storage]
        OpenAIAPI[OpenAI]
        StripeAPI[Stripe]
    end

    Code --> Schema
    Code --> PromptsDir
    Code --> env
    DBUrl --> SupabaseSvc
    SupabaseUrl --> SupabaseSvc
    SupabaseAnon --> SupabaseSvc
    OpenAIKey --> OpenAIAPI
    StripeKey --> StripeAPI
    Code --> VercelHost
```

---

## 5. User Flow (Screens)

```mermaid
flowchart TD
    Landing[Landing page]
    SignUp[Sign up]
    SignIn[Sign in]
    Dashboard[Dashboard or Create story]
    CreateForm[Create story form]
    Generating[Generating...]
    Reader[Story reader]
    ParentNotes[Parent notes]
    Feedback[Thumbs up or down]
    Library[Library]
    Paywall[Paywall if trial ended]

    Landing --> SignUp
    Landing --> SignIn
    SignUp --> Dashboard
    SignIn --> Dashboard
    Dashboard --> CreateForm
    CreateForm --> Generating
    Generating --> Reader
    Reader --> ParentNotes
    ParentNotes --> Feedback
    Feedback --> Library
    Feedback --> CreateForm
    Library --> Reader
    Library --> CreateForm
    CreateForm -.->|trial ended| Paywall
    Paywall --> StripeCheckout[Stripe Checkout]
```

---

## 6. Future: iOS and Android Apps

When we add native or cross-platform mobile apps:

- **Same backend.** Web, iOS, and Android all talk to the **same Supabase project** (same database, same auth, same storage). We do not add a second backend for mobile.
- **Supabase SDKs.** We use Supabase’s official Swift (iOS) and Kotlin (Android) SDKs so the mobile apps sign in and read/write data the same way as the web app.
- **Stripe.** One Stripe account; use Stripe’s iOS/Android SDKs or API for subscriptions in the apps.
- **Hosting.** The Next.js web app stays on Vercel. Mobile apps are distributed via the App Store and Play Store; they call our API (Next.js on Vercel) and/or Supabase directly.

This doc assumes web-first; we’ll add a mobile section when we start iOS/Android work.

---

*Update this doc when you add or change components. Keep [SPARKWISE_PROJECT_OVERVIEW_1.md](../SPARKWISE_PROJECT_OVERVIEW_1.md) as the product source of truth.*
