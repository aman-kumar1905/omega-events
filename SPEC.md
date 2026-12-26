# SPEC.md — Omega Event Management Company (Asansol) — Premium Demo

## 1. Brand Direction & Design Token Brief (Pre-Build Gate)

- **Brand Vibe & Visual Personality:** Architectural, nocturnal luxury, editorial, high-precision hospitality.
- **Strictly Avoid:** Red-and-yellow tent-house templates, generic stock clip-art, cluttered carousels, neon rainbow party gradients, or corporate buzzwords ("elevate", "unleash", "transform your digital journey").
- **Color Palette Tokens:**
  - `--bg-primary`: `#0B0B0E` (Deep Obsidian)
  - `--bg-surface`: `#141419` (Charcoal Velvet cards)
  - `--bg-elevated`: `#1C1C24` (Interactive panels / Estimator)
  - `--accent-primary`: `#D4AF37` (Champagne Gold — primary CTAs, fine borders, highlights)
  - `--accent-hover`: `#E5C558` (Warm Burnished Gold)
  - `--text-primary`: `#F7F3EB` (Warm Ivory)
  - `--text-secondary`: `#B3AEA4` (Muted Stone)
  - `--border-subtle`: `rgba(212, 175, 55, 0.18)`
- **Typography Pairing:**
  - **Headings:** `Cormorant Garamond` (weights 500, 600, 700 — refined editorial serif)
  - **Body & UI:** `Plus Jakarta Sans` (weights 400, 500, 600 — crisp legibility on mobile)
- **Target Audience:** High-budget wedding families, corporate HR/admin heads, industrial/institutional organizers, and concert promoters across Asansol, Durgapur, Raniganj, Burnpur, and West Bengal.
- **Primary Conversion Goal:** Capture qualified event inquiries with date, guest count, and budget via (1) 60-Second Event Budget Estimator, (2) 24/7 AI Event Concierge Widget, and (3) Pre-filled WhatsApp / Direct Call CTAs.

---

## 2. Sitemap & Page Architecture

- **Routes (Next.js App Router / Vite React Router):**
  1. `/` — Home (Primary Demo Landing Page)
  2. `/services` — Detailed 4-Vertical Service Breakdown
  3. `/portfolio` — Filterable Event Showcase Gallery
  4. `/contact` — Direct Booking, Estimator & Asansol Office Details

- **Home (`/`) Section Order:**
  1. Sticky Glass Navbar (Logo + `Services`, `Portfolio`, `Estimator`, `Contact` + Gold `Book Consultation` button)
  2. Full-Bleed Editorial Hero (5-second clarity + Trust Strip)
  3. Proof Bar (Est. 2013 • 4.7★ 195+ Reviews • Asansol & Durgapur • End-to-End Execution)
  4. 4 Core Verticals Grid (Weddings, Corporate Events, Live Concerts & DJ, Celebrity & Artist Management)
  5. Interactive **60-Second Event Budget & Availability Estimator** (4-step card flow)
  6. Filterable Signature Showcase (`All`, `Weddings`, `Corporate`, `Live & DJ`, `Celebrity Shows`)
  7. How We Deliver (4-step production process: Concept → 3D Layout → Production → Show-Day Command)
  8. Asansol & Durgapur Client Testimonials
  9. Focused FAQs (Accordion — 5 real local buyer objections)
  10. Final High-Contrast CTA Band + Compact Inquiry Form
  11. Footer (Office address, quick links, contact, copyright)
  12. Persistent Overlays: Floating **Omega AI Event Concierge** (bottom-right) + Mobile-Only Sticky Bottom Bar (`Call Now` + `WhatsApp Us`)

---

## 3. Real Section-by-Section Copy

### Hero Section (`/`)
- **Eyebrow:** `ASANSOL • DURGAPUR • WEST BENGAL — SINCE 2013`
- **H1:** `Bespoke Weddings, Corporate Galas & Live Shows — Produced Without Compromise.`
- **Subheadline:** `From open-ground wedding transformations to full-scale celebrity concerts and corporate conferences, Omega Event Management handles design, sound, artists, and show-day logistics under one roof.`
- **Primary CTA:** `Estimate Your Event Budget` (scrolls smoothly to `#estimator`)
- **Secondary CTA:** `WhatsApp Our Planners` (opens pre-filled WhatsApp link)
- **1-Line Trust Strip:** `13+ Years in Asansol  •  4.7★ Rated (195+ Reviews)  •  Weddings, Corporate & Celebrity Production`

### Core Verticals Section (`<h2>`)
- **Section Heading:** `Four Verticals. One Production Standard.`
- **Card 1 — `<h3>Luxury Weddings & Venue Design</h3>`**
  `Complete architectural mandaps, open-ground venue transformations, sangeet staging, floral styling, hospitality desks, and end-to-end guest flow across Asansol and Durgapur.`
- **Card 2 — `<h3>Corporate Events & Conferences</h3>`**
  `Annual galas, product launches, dealer meets, award nights, and townhalls with precision AV setups, LED walls, stage branding, and tight run-of-show management.`
- **Card 3 — `<h3>Live Concerts, Musical Nights & DJ</h3>`**
  `Concert-grade line-array sound, truss lighting rigs, kinetic stage effects, and high-energy DJ or live band production built for large crowds and seamless acoustics.`
- **Card 4 — `<h3>Celebrity, Artist & PR Management</h3>`**
  `Direct artist booking, technical riders, travel hospitality, green-room security, and event PR for Bollywood performers, playback singers, anchors, and regional headliners.`

### Interactive 60-Second Event Budget Estimator (`#estimator`)
- **Section Heading:** `Get a Realistic Budget Range in 60 Seconds`
- **Subcopy:** `Select your event scale below for an instant planning estimate, then unlock a custom layout and date check with our senior producer.`
- **Step 1 — Event Type:** `Luxury Wedding` | `Corporate Event` | `Live Concert / DJ Night` | `Celebrity / Private Gala`
- **Step 2 — Expected Guests:** `Up to 150` | `150 – 400` | `400 – 800` | `800+ Guests`
- **Step 3 — Production Tier:** `Signature (Clean & Modern)` | `Grand (Custom Decor + Pro AV)` | `Bespoke Luxury (Full Venue Build + Artists)`
- **Step 4 — Event Date & City:** Month/Date picker + City selector (`Asansol`, `Durgapur`, `Raniganj / Burnpur`, `Other West Bengal`)
- **Output Card:** Displays calculated INR estimate range (deterministic client-side pricing matrix, e.g., `₹2.5L – ₹4.5L`, `₹6L – ₹12L`, `₹15L+`) + `"Send This Breakdown on WhatsApp"` button (auto-populates selected options into WhatsApp message) + `"Request Exact Proposal"` mini-form trigger.

### Process Section (`<h2>`)
- **Section Heading:** `How We Run Every Event From Brief to Encore`
- **01 — Discovery & Venue Walkthrough:** `We inspect your venue dimensions, power load, guest entry points, and timeline before quoting a single rupee.`
- **02 — Concept & Production Blueprint:** `You get a clear moodboard, stage and seating layout, AV spec sheet, and itemized budget with zero hidden add-ons.`
- **03 — Fabrication & Artist Lock:** `In-house decor builds, vetted lighting/sound rigs, and locked artist riders managed on one master schedule.`
- **04 — Show-Day Command:** `Dedicated floor managers run every cue, vendor check-in, and contingency so you stay a guest at your own event.`

### Testimonials Section (`<h2>`)
- **Section Heading:** `Trusted Across Asansol Since 2013`
- **Review 1:** `"They turned an empty open ground into a wedding venue our entire family still talks about. Every lighting cue and guest entry ran on clockwork."` — *S. Chatterjee, Wedding Client, Asansol* `[CLIENT_TO_CONFIRM_REAL_NAME]`
- **Review 2:** `"Our annual corporate gala for 450 attendees needed zero audio glitches and strict schedule control. Omega's production team delivered ahead of time."` — *R. Mukherjee, Regional Operations Lead, Durgapur* `[CLIENT_TO_CONFIRM_REAL_NAME]`
- **Review 3:** `"From artist coordination to crowd sound balance, the musical night felt like a metro-city concert right here in Asansol."` — *A. Banerjee, Cultural Committee Head, Burnpur* `[CLIENT_TO_CONFIRM_REAL_NAME]`

### FAQs Section (`<h2>`)
- **Section Heading:** `Straight Answers Before We Meet`
- **Q1: How early should we book Omega Events for a wedding or major show?**
  `For peak winter wedding dates (November–February) and celebrity concerts, we recommend locking dates 3 to 6 months ahead. For corporate events, we can execute with 3 to 4 weeks' notice.`
- **Q2: Do you work outside Asansol?**
  `Yes. While our headquarters is on Mother Teresa Road in Asansol, we regularly produce weddings, corporate galas, and concerts across Durgapur, Raniganj, Burnpur, Dhanbad, and Kolkata.`
- **Q3: Can we book only decor, AV/DJ, or artist management separately?**
  `Yes. You can hire us for full turnkey production or book specific verticals such as venue decor, concert sound and lighting, or celebrity/artist booking.`
- **Q4: How does pricing work — do you have fixed packages?**
  `Every venue and guest count changes the technical setup. Use our 60-second estimator above for a ballpark range, and we provide a line-by-line transparent quote after a quick venue and brief review.`
- **Q5: Do you handle celebrity riders, permissions, and backstage logistics?**
  `Yes. Our artist management desk handles booking contracts, technical sound riders, hospitality, stage security coordination, and show-day cueing.`

### Footer Copy
- **Brand Line:** `Omega Event Management Company — Crafting landmark weddings, corporate galas, and live entertainment in Asansol since 2013.`
- **Address:** `Mother Teresa Road, Hill View North / Chelidanga, Asansol, West Bengal 713304 [CLIENT_TO_CONFIRM]`
- **Phone / WhatsApp:** `+91 96417 83404 [CLIENT_TO_CONFIRM]`
- **Hours:** `Mon – Sun: 10:00 AM – 8:30 PM IST [CLIENT_TO_CONFIRM]`

---

## 4. Conversion, WhatsApp & Form Spec

- **Primary Inquiry Form (Strictly 5 Fields Max):**
  1. `full_name` (Text, **Required**) — Placeholder: `Your Name`
  2. `phone` (Tel, **Required**, 10-digit Indian mobile validation) — Placeholder: `10-digit WhatsApp / Mobile Number`
  3. `event_type` (Select, **Required**) — Options: `Luxury Wedding`, `Corporate Event`, `Live Concert / DJ Night`, `Celebrity / Artist Booking`, `Private Celebration`
  4. `event_date` (Date / Month Text, **Optional**) — Placeholder: `Tentative Date or Month`
  5. `budget_range` (Select, **Optional**) — Options: `₹1L – ₹3L`, `₹3L – ₹7L`, `₹7L – ₹15L`, `₹15L+`, `Not Decided Yet`
- **Submit Action:** POST to Core Engine `/submit-lead` (with `client_id: "omega_events"`) + instant on-screen confirmation + fallback `"Continue on WhatsApp"` button so zero leads are lost even if offline.
- **Pre-Filled WhatsApp Link:**
  `https://wa.me/919641783404?text=Hi%20Omega%20Events%20team%2C%20I%20would%20like%20to%20plan%20an%20event%20in%20Asansol%2FDurgapur.%20Please%20share%20availability%20and%20next%20steps.` *(Replace `919641783404` if `[CLIENT_TO_CONFIRM]` changes)*
- **Sticky Mobile CTA Bar (`md:hidden`, fixed bottom, height 60px, z-40):**
  - Left button (48%): `Call Now` (`tel:+919641783404`)
  - Right button (52%, Gold fill): `WhatsApp Us` (pre-filled WhatsApp URL)
  - *Layout Rule:* Position floating AI Chat Widget launcher at `bottom-20 right-4` on mobile (`bottom-6 right-6` on desktop) so it NEVER overlaps the sticky mobile bar.
- **Trust Signals Placed Directly Under CTAs:**
  `Est. 2013 • 4.7★ (195+ Reviews) • Transparent Itemized Quotes • Direct Senior Producer Call`

---

## 5. Technical SEO & Local Schema Data

| Page | `<title>` (50–60 chars) | `<meta name="description">` (140–160 chars) |
| :--- | :--- | :--- |
| `/` | `Omega Events Asansol \| Weddings, Corporate & Live Shows` | `Asansol's trusted event management company since 2013. Custom weddings, corporate galas, celebrity nights & DJ setups across Asansol-Durgapur. Get a quote.` |
| `/services` | `Event Services in Asansol \| Weddings, Concerts & Corporate` | `Explore Omega Events' full-service planning in Asansol: wedding decor, corporate conferences, artist booking, and live sound setups. Book your date today.` |
| `/portfolio` | `Event Portfolio & Gallery \| Omega Events Company Asansol` | `Browse weddings, open-ground decor transformations, musical nights, and celebrity shows produced by Omega Events in Asansol and Durgapur since 2013.` |
| `/contact` | `Book Your Event \| Omega Events Management Company Asansol` | `Plan your wedding, corporate gala, or live show with Omega Events Asansol. Use our 60-second budget estimator or WhatsApp our planners for instant dates.` |

- **Open Graph (`og:title` / `og:description`):** Mirror page `<title>` and `<meta name="description">`; set `og:image` to `1200x630` hero event photo and `og:locale` to `en_IN`.
- **JSON-LD (`LocalBusiness` / `EventPlanner`) Checklist in `index.html` or Root Layout:**
  - `@type`: `["LocalBusiness", "EventPlanner"]`
  - `name`: `Omega Event Management Company`
  - `foundingDate`: `2013`
  - `telephone`: `+91-9641783404` `[CLIENT_TO_CONFIRM]`
  - `address`: Mother Teresa Road, Chelidanga, Asansol, West Bengal `713304`, `IN`
  - `areaServed`: `["Asansol", "Durgapur", "Raniganj", "Burnpur", "West Bengal"]`
  - `aggregateRating`: `ratingValue: "4.7"`, `reviewCount: "195"` `[CLIENT_TO_CONFIRM]`
  - `priceRange`: `₹₹₹`

---

## 6. Client Asset Checklist (For Post-Approval Final Launch)

For the **demo**, use curated high-res editorial dark-luxury event imagery (Unsplash/Pexels) tagged for swap. After deal close, collect from client:
- [ ] **Brand Logo:** Transparent PNG/SVG (gold or white horizontal version for dark header)
- [ ] **Hero LCP Image (Landscape 16:9, min 1920x1080, `<200KB` WebP):** Best grand wedding stage or packed concert wide shot
- [ ] **4 Vertical Cover Photos (Landscape 4:3):** 1 Luxury Wedding mandap, 1 Corporate stage/LED setup, 1 Live Concert/DJ lighting rig, 1 Celebrity/Artist on stage
- [ ] **Portfolio Set (8–12 Photos, mix of 4:3 Landscape + 3:4 Portrait):** Real Asansol/Durgapur venues + before/after open-ground transformation if available
- [ ] **Optional Short Showreel (15–20 sec muted MP4, `<5MB`):** For optional Hero background loop
- [ ] **Verified Details:** Final WhatsApp number, exact office address, Instagram/YouTube handles, and 3 real client testimonial names

---

## Antigravity Execution Plan (Gemini 4 Hydrogen)

### Phase 1: Core Architecture, Copy & Interactive Estimator
- **Hydrogen Thinking Level:** `medium` (switch to `high` for Estimator logic & form validation)
- **Exact File Structure:**
  - `src/styles/tokens.css` (Color & typography CSS variables)
  - `src/data/omegaContent.ts` (All copy, services, portfolio items, FAQs, pricing matrix)
  - `src/components/Navbar.tsx`, `src/components/Hero.tsx`, `src/components/ServicesGrid.tsx`
  - `src/components/EventEstimator.tsx` (4-step state machine + deterministic INR range calculator + dynamic WhatsApp breakdown URL)
  - `src/components/PortfolioGallery.tsx` (Category filter tabs + lightbox preview)
  - `src/components/InquiryForm.tsx` (5-field validated form + `/submit-lead` integration + fallback WhatsApp CTA)
  - `src/components/MobileStickyBar.tsx` & `src/components/Footer.tsx`
  - `src/pages/Home.tsx`, `src/pages/Services.tsx`, `src/pages/Portfolio.tsx`, `src/pages/Contact.tsx`
- **Edge Cases to Handle:**
  - Indian 10-digit phone validation (strip `+91`, spaces, dashes before validating).
  - Estimator must work cleanly even if user skips optional date; never show `NaN` or `₹0`.
  - All external images must have graceful dark-surface fallback + `aspect-ratio` locked to prevent CLS.
- **Phase 1 Verification Commands (Auto-fix any errors before Phase 2):**
  ```bash
  npm run lint && npm run build