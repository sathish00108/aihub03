# Product Requirements Document (PRD): AI Hub

## 1. Document Control & Overview
* **Project Name:** AI Hub
* **Document Type:** Product Requirements Document (PRD)
* **Target Audience:** Tamil Nadu & Pan-India Students, Job Seekers, Working Professionals, and Aspiring Small Business Owners
* **Launch Channels:** Instagram, YouTube, Facebook, and X (Twitter)
* **Core Value Proposition:** A 100% free, zero-login discovery and interactive career/business readiness platform featuring official company-provided free AI courses (ChatGPT, Claude, Gemini, etc.), verified free AI tools, interactive job-safety simulators, and live community mentorship—eliminating AI layoff fear and hesitation around starting a business.

---

## 2. Design System & UI Architecture (FreeCourse Hub Standard)
**AI Hub** inherits the complete visual language, thumbnail system, and structural architecture of **FreeCourse Hub**:

### 2.1 Visual Theme (Playful Neo-Brutalism)
* **Color Palette:**
  * Primary Canvas: Crisp Off-White (`#FFFDF9`) with subtle technical dot/line grid overlay
  * Card Surfaces: Pure White (`#FFFFFF`)
  * Primary Brand Accent: High-Contrast Crimson Red (`#E11D48` / `#DC2626`)
  * Secondary Highlights: Vibrant Amber Yellow (`#FACC15`), Mint Green (`#34D399`), and Sky Blue (`#38BDF8`) for status tags and badges
  * Borders & Ink: Pitch Black (`#000000`)
* **Borders, Shadows & Tactile Physics:**
  * Solid `2px` to `3px` black borders (`#000000`) across all cards, thumbnails, buttons, inputs, modals, and badges.
  * Hard offset drop shadows (`4px 4px 0px #000000`) on interactive elements.
  * Tactile button press states (`translate(2px, 2px)` with shadow reduction on click/active).
* **Typography:** Bold geometric display headings paired with clean, high-legibility sans-serif body typography.

### 2.2 Thumbnail System & Visual Media Architecture
* **Course & Tool Thumbnail Cards:** Every course and tool card features a dedicated **16:9 / 4:3 Neo-Brutalist Thumbnail Container** at the top of the card with a thick bottom black border.
* **Thumbnail Capabilities:**
  * Supports custom thumbnail image URLs or auto-generated branded Neo-Brutalist cover banners featuring the official provider badge (OpenAI, Anthropic, Google, Microsoft, etc.), sector icon, and `"100% FREE"` ribbon.
  * Admin Dashboard includes full **Thumbnail Management** (add/edit thumbnail image URL, live thumbnail preview before publishing, and fallback branded cover generator).
  * Dedicated **"Official Free AI Courses" Featured Thumbnail Banner** highlighting zero-cost company login courses (ChatGPT, Claude, Gemini).

### 2.3 Dual Interface Architecture
1. **Public User Interface (Zero-Login):**
   * **Strict Zero-Login Policy on AI Hub:** Visitors never create an account, enter an email, or sign in to browse **AI Hub**.
   * Users explore courses/tools freely on **AI Hub** and click through to official vendor portals (e.g., OpenAI, Anthropic, Google) where they log in on the provider's official site to take the free course.
2. **Owner Admin Dashboard (`/admin` - Passcode Protected):**
   * Private management portal for the platform owner to create, read, update, reorder, and delete all platform content, thumbnails, Zoom schedules, community threads, and sponsored slots.

---

## 3. Core Functional Requirements (The 8 Core Features)

### Feature 1: Official Free AI Courses Hub (Sector-Wise & Zero-Login)
* **Strict Free-Only Rule:** Lists exclusively 100% free courses provided directly by official tech companies (ChatGPT/OpenAI, Claude/Anthropic, Gemini/Google, Microsoft, IBM, etc.). Zero paid courses, zero hidden upsells.
* **Filtering & Search:** Filter by Sector (*Marketing, Design, Coding, Business, Logistics & Supply Chain, Office Productivity*), Official Provider, and Difficulty Level.
* **Course Card Components:**
  * Custom/Branded Course Thumbnail with provider logo badge.
  * `"100% Free • Login on Official Site"` verification pill.
  * Duration, Difficulty Level, and crisp Tanglish/English TL;DR summary.
  * Direct external `"Start Free Course ↗"` button.

### Feature 2: All-in-One Free AI Tools Directory + Prompt Vault
* **Curated Directory:** Categorized repository of verified free AI tools (Writing, Image, Video, Voice, Presentations, Data/Sheets).
* **Honest Free-Tier & No-Hype Badges:**
  * Transparent tier tags: `Completely Free`, `Daily Free Credits`, `No Credit Card Needed`.
  * **No-Hype Reality Check:** Clear note separating real capabilities from social media exaggeration.
* **Expandable Prompt Vault:** Every tool card includes an interactive **"Prompt Vault"** drawer containing **3 Ready-to-Copy Prompts** with one-click copy functionality.

### Feature 3: Smart Goal & Pocket-Time Finder
* **Intent-Based Goal Matcher:** Users select a practical goal (*"Edit a 1-Min Reel"*, *"Create a College PPT"*, *"Automate Office Reports"*, *"Start a Small Business"*) to immediately receive a paired **Free Course + Free Tool Combo Stack**.
* **Pocket-Time Study Filters:** Filter learning modules by available time: **10 Mins (Quick Bite)**, **30 Mins (Coffee Break)**, **1 Hour (Deep Dive)**, and **Weekend Sprint**.
* **7-Day "Fear-to-Skill" Starter Plan:** Interactive day-by-day checklist designed for absolute beginners to build confidence without technical overwhelm.

### Feature 4: AI Skill & Course Comparator (Battle Mode)
* **Side-by-Side Comparison Engine:** Users select any two free courses or any two AI tools to compare side-by-side.
* **Comparison Matrix:** Evaluates Beginner Friendliness, Core Skills Learned, Time Commitment, Free Tier Limits, and Best Use Case, concluding with a clear **"Best Choice Verdict"**.

### Feature 5: Interactive AI Job Safety & Skill Upgrade Simulator
* **Career & Layoff Readiness Tool:** Allows students and working professionals to select their role (*Admin/Data Entry, Customer Support, Retail/Logistics, Content/Marketing, Finance/Billing, College Student*) and toggle their daily repetitive tasks.
* **Dynamic Simulation Output:**
  * Displays a visual **Routine Automation Exposure Meter** vs. **Human + AI Superpower Potential**.
  * Recommends an immediate, actionable upgrade path linking to 2–3 free official courses and tools in **AI Hub**.

### Feature 6: Career Roadmaps & Workflow "Recipes" (Job + Small Business)
* **Role-Based Skill Roadmaps:** Visual step-by-step progression tracks (*Beginner ➔ Intermediate ➔ Pro*) linking directly to official free courses and tools.
* **3-Tool Workflow Recipes:** End-to-end blueprints chaining 3 free tools together to complete real-world deliverables.
* **Tamil Nadu & India Specialized Packs:**
  * **AI for Small Business Starter Kit:** Zero-budget branding, WhatsApp catalog, ad posters, and customer response workflows for new entrepreneurs.
  * **1-Hour Business Idea Validator:** Guided free-AI workflow to test market demand and competition before investing money.
  * **Tamil & Voice AI Corner:** Curated free voice-to-text and bilingual (Tamil + English) AI tools for users who prefer speaking or working in Tamil.

### Feature 7: Free Live Zoom Meet Hub, TN Success Wall & Hiring/Workshop Board
* **Free Live Zoom Meet Hub:** Featured Neo-Brutalist banner displaying upcoming weekly/monthly **100% Free Zoom Sessions** (topic, date, IST timing, agenda) with a **One-Tap Join Zoom** button.
* **TN Local Success Wall:** Real stories of Tamil Nadu students, employees, and small business owners using free AI tools to advance their careers or businesses.
* **Parents & Family AI Awareness Guide:** Simple, jargon-free one-page guide explaining AI opportunities and online safety to parents and elders.
* **TN Hiring & Free Workshop Board:** Community noticeboard for fresher openings, internships, and free AI workshops.

### Feature 8: Name-Only Open Conversation Board (Zero-Signup Community)
* **Frictionless Community Wall:** Users participate without creating accounts—simply entering their **Name**, optional **Role/City Tag** (e.g., *Student - Chennai*, *Business Owner - Madurai*), **Topic Category**, and **Message**.
* **Topic Channels:** *AI Doubts, Job & Layoff Prep, Small Business AI, Tool Recommendations*.
* **Moderation:** Admin can pin valuable discussions or delete spam/off-topic posts.

---

## 4. Monetization & Revenue Touchpoints (Target: ₹50,000/Month Turnover)
All 8 core features remain **100% free** to end users. Revenue generation is integrated cleanly through 4 admin-controlled touchpoints:

1. **Featured Partner / Sponsored Spotlight Card:** Dedicated Neo-Brutalist card slot (explicitly badged `Sponsored / Partner`) in the main grid with custom thumbnail, headline, link, and ON/OFF toggle in the Admin Dashboard.
2. **Optional 1-on-1 Custom AI Setup / Audit CTA:** Subtle action banner beneath the Free Zoom Meet Hub & Small Business Starter Kit offering paid personal workflow setup or career/resume audits for interested professionals and business owners.
3. **"Partner With Us" Inbound Trigger:** Header/footer trigger opening a clean collaboration inquiry modal/link for ed-tech academies, AI startups, and local brands.
4. **Promoted / Top-Pinned Listings on Hiring & Workshop Board:** Standard community listings remain free, while companies and institutes can pay to pin/highlight workshops or hiring announcements at the top of the board.

---

## 5. Admin Dashboard Specifications (`/admin`)
The Owner Admin Interface must provide full CRUD + Thumbnail management across all modules:
* **Courses Manager:** Add/Edit/Delete courses, upload/paste thumbnail URL with live preview, assign Official Provider, Sector, Pocket-Time tag, Level, TL;DR summary, and Official URL.
* **Tools Manager:** Add/Edit/Delete AI tools, manage thumbnail, category, free-tier badge, No-Hype Reality Check text, and 3 Copy-Paste Prompts.
* **Zoom Meet & Banner Manager:** Update live Zoom link, session topic, date/time, and toggle session status (`Live Now` / `Upcoming`).
* **Monetization & Sponsor Manager:** Toggle Sponsored Spotlight Card ON/OFF, edit sponsor thumbnail/link, and pin/unpin Hiring & Workshop listings.
* **Community Moderator:** Pin or delete posts on the Name-Only Open Conversation Board.

---

## 6. Non-Functional Requirements
* **Mobile-First Performance:** Optimized for high-traffic mobile referrals from Instagram Reels, YouTube Shorts, Facebook, and X; fast initial load (< 2 seconds on 4G).
* **Persistence & Reliability:** State persisted via database/local storage with instant client-side filtering and zero broken external links.
* **Accessibility & Clarity:** High-contrast borders and typography ensuring readability across all screen sizes.