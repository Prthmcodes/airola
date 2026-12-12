# Airola: SEO and GEO audit

**Date:** 12 December 2026. **Scope:** code in this repo (HEAD `0556fae`) and the live site at https://airola.co.uk, fetched today.
**Method:** I read the source, fetched all 28 live URLs with curl (with Googlebot, GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Google-Extended, Bingbot and CCBot user agents), parsed the HTML for tags, headings, links, images and JSON-LD, and ran web searches.
**Limits:** the PageSpeed Insights API returned "Quota exceeded" today, so performance is static analysis plus the lab numbers already in [audit/REPORT.md](audit/REPORT.md). The web search tool I have is not Google, so it cannot confirm Google's index or Google rankings. Ahrefs and Similarweb connectors exist but are not authorised (`/mcp`), so I have no backlink or traffic data. No audit file was changed apart from creating this report.

---

## 1. Executive summary

**SEO score: 5.5 / 10. GEO score: 6.5 / 10.**

The technical base is now good. The site that the October audit called "an almost empty page" for crawlers is now fully prerendered, every public URL returns real HTML with its own title, canonical and JSON-LD, and AI crawlers get the same full page as Google. What holds the site back is no longer code. It is the lack of **local relevance pages, local proof (Google Business Profile, reviews, citations), measurement, and trust detail**. Those are the things that decide local rankings and whether AI answers trust you enough to cite you.

One strategic point first: your brief names targets like "cleaning services in [area]" and "end of tenancy cleaning London". The site sells **Airbnb and short-let turnover cleaning only**, and says so ("No domestic or office cleaning, just guest-ready resets", live home page). Targeting end-of-tenancy or general domestic searches would need a new service, not SEO. This audit targets what you actually sell: "Airbnb cleaning / turnover cleaning / short-let cleaning + [East London area]". If you want to add end-of-tenancy cleaning as a service, that is a business decision (backlog item **G6**).

**Top 5 strengths**
1. Every public route is prerendered static HTML with a unique title, description, canonical, Open Graph and twitter card, and the build fails rather than ship an empty shell ([scripts/prerender.mjs](scripts/prerender.mjs)). Verified live on all 15 indexable URLs.
2. Clean host handling: http→https and www→apex are single 308 redirects, unknown URLs return a real **404**, HSTS is on, `/offer` 308s to `/pricing`.
3. AI-crawler friendly: robots.txt allows everything public, `llms.txt` is live and matches the repo, and GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot and Google-Extended all receive the full 38,957-byte `/pricing` HTML with H1.
4. Prices are consistent everywhere I checked: £55 Standard, £75 Premium, +£20 per bedroom, 10% rebook discount, in meta descriptions, JSON-LD, llms.txt, blog posts and visible copy. No £45 or £65 remains on any live page.
5. Six question-led blog posts (760–1,260 words each) with visible FAQ sections, valid FAQPage, Article and BreadcrumbList JSON-LD, and good internal links to /pricing and /quote. Well shaped for AI citation.

**Top 5 problems**
1. **No indexable local pages.** The three area pages (Stratford, Canary Wharf, Royal Wharf) are live but `noindex` and out of the sitemap, blocked by two unfilled `[CONFIRM]` facts each in [config/areas.ts:28-31](config/areas.ts:28). The home page is the only page targeting a location, and only "East London". Five of the eight areas you list have no page at all.
2. **No local proof that I can verify.** No Google Business Profile could be confirmed, there are 3 reviews (on-site only), no citations found, no map, and the schema `address` is just "Stratford, London". For local pack rankings, Google Business Profile and its reviews matter far more than anything on the website.
3. **No measurement.** No analytics, no conversion or call tracking anywhere in the code (only the Search Console verification tag, [index.html:6](index.html:6)). You cannot currently tell which page or query produces a WhatsApp message or a quote.
4. **Thin trust pages and unproven claims.** About is 147 words with no person's name or photo; Contact is 45 words. Photos are stock ("Illustrative image"). "Fully insured" appears on the home page, footer and legal page with no insurer or cover detail, and copy says "team" and shows "two cleaners", while you describe Airola as a sole trader. These weaken E-E-A-T, and claims that are not accurate are a trust and consumer-law risk.
5. **Brand entity is weak and confusable.** "Airola" collides with Airalo (per your 19 Nov check), the search tool I used returned zero airola.co.uk pages for `site:airola.co.uk` and `"airola.co.uk"`, the only `sameAs` is Instagram, and airola.uk does not resolve at all (NXDOMAIN), even though the Instagram handle is @airola.uk.

Also urgent: **the giveaway closes tomorrow (13 Dec 2026, 23:59)** and `/giveaway` is in the sitemap, llms.txt, main nav and footer. After it closes it becomes a stale indexable page (backlog **QW2**).

---

## 2. Site map and architecture

**Stack:** React 19 + TypeScript SPA built with Vite 6 ([package.json](package.json)). Routing is a `Page` enum mapped to paths in [config/routes.ts](config/routes.ts); [App.tsx](App.tsx) uses `history.pushState`. **Rendering:** CSR, plus post-build static prerendering of 23 routes with Puppeteer ([scripts/prerender.mjs](scripts/prerender.mjs)); the SPA hydrates over the snapshot. **Hosting:** Vercel, static output plus two serverless functions in [api/](api/). **Config:** [vercel.json](vercel.json) (one redirect, SPA rewrites for signed-in routes, `X-Robots-Tag` headers). **SEO plumbing:** head tags in [index.html](index.html) and set per route in [App.tsx:156-185](App.tsx:156); JSON-LD in [components/LocalBusinessSchema.tsx](components/LocalBusinessSchema.tsx), [pages/PricingPage.tsx:17](pages/PricingPage.tsx:17), [pages/LandingPage.tsx:703](pages/LandingPage.tsx:703), [pages/BlogPost.tsx:59](pages/BlogPost.tsx:59), [pages/AreaPage.tsx:42](pages/AreaPage.tsx:42); static [public/robots.txt](public/robots.txt), [public/sitemap.xml](public/sitemap.xml), [public/llms.txt](public/llms.txt). **Images:** WebP `srcset` via `<picture>`, explicit width/height, lazy below the fold. **Fonts:** self-hosted Fraunces and Inter variable, latin subsets preloaded. **Analytics/scripts:** none; no third-party scripts at all.

### Page inventory (from the live HTML, 12 Dec 2026)

Word count is visible text inside `<main>` only (excludes nav and footer).

| URL | Status | Title (chars) | Meta description (chars) | H1 | Canonical | Index | Words |
|---|---|---|---|---|---|---|---|
| / | 200 | Airbnb Turnover Cleaning East London \| Airola (45) | Airbnb turnover cleaning in East London. Guest-ready resets with photo proof… (147) | Flawless Airbnb Turnovers Every Check-Out. | / | yes | 1,392 |
| /pricing | 200 | Airbnb Cleaning Prices, From £55 \| Airola (41) | …Standard from £55, Premium from £75 (1-bed), +£20 per extra bedroom… (154) | Simple, Honest Pricing | /pricing | yes | 394 |
| /quote | 200 | Get Your Turnover Clean Price in 60 Seconds \| Airola (52) | Instant price for your Airbnb turnover clean in East London… (153) | Get Your Price | /quote | yes | 222 |
| /about-us | 200 | About Airola \| Airbnb Turnover Cleaners in East London (54) | About Airola: an East London team that only does Airbnb… (152) | Built for Hosts Who Value Peace of Mind | /about-us | yes | **147** |
| /contact | 200 | Contact Airola \| Airbnb Cleaning East London (44) | Contact Airola about Airbnb turnover cleaning… (152) | Contact Us | /contact | yes | **45** |
| /testimonials | 200 | Airbnb Host Reviews \| Airola (28) | Reviews from East London Airbnb hosts… (144) | What East London hosts say | /testimonials | yes | 234 |
| /giveaway | 200 | Win a Free Turnover Clean \| Airola Giveaway (43) | …Closes Sunday 13 December 2026. (151) | Win a Free Turnover Clean | /giveaway | yes | 548 |
| /legal | 200 | Terms, Privacy and Giveaway Rules \| Airola (42) | (148) | Privacy, Terms & Cookies | /legal | yes | 443 |
| /blog | 200 | Airbnb Hosting Blog: Turnover Cleaning Tips \| Airola (52) | (145) | Airbnb hosting blog | /blog | yes | 269 |
| /blog/airbnb-turnover-cleaning-cost-london | 200 | Airbnb Turnover Cleaning Cost in London \| Airola (48) | (143) | How much does Airbnb turnover cleaning cost in London? | self | yes | 937 |
| /blog/airbnb-turnover-cleaning-checklist | 200 | Airbnb Turnover Cleaning Checklist \| Airola (43) | (148) | What should an Airbnb turnover clean include? A checklist for hosts | self | yes | 819 |
| /blog/how-long-does-an-airbnb-turnover-clean-take | 200 | How Long Does an Airbnb Turnover Clean Take? \| Airola (53) | (150) | How long does an Airbnb turnover clean take? | self | yes | 800 |
| /blog/same-day-airbnb-turnover-preparation | 200 | How to Prepare for a Same-Day Airbnb Turnover \| Airola (54) | (151) | How to prepare your Airbnb for a same-day turnover | self | yes | 762 |
| /blog/photo-proof-after-cleaning-airbnb | 200 | Why Photo Proof After Cleaning Protects Hosts \| Airola (54) | (148) | Why photo proof after cleaning protects Airbnb hosts | self | yes | 763 |
| /blog/airbnb-cleaning-fee | 200 | Airbnb Cleaning Fee: How Much to Charge \| Airola (48) | (150) | How much cleaning fee should an Airbnb host charge? | self | yes | 1,264 |
| /areas/stratford | 200 | Airbnb Turnover Cleaning in Stratford \| Airola (46) | (152) | Airbnb Turnover Cleaning in Stratford | self | **noindex** | 234 |
| /areas/canary-wharf | 200 | Airbnb Turnover Cleaning in Canary Wharf \| Airola (49) | (155) | Airbnb Turnover Cleaning in Canary Wharf | self | **noindex** | 235 |
| /areas/royal-wharf | 200 | Airbnb Turnover Cleaning in Royal Wharf \| Airola (48) | (154) | Airbnb Turnover Cleaning in Royal Wharf | self | **noindex** | 235 |
| /login, /thanks, /quote/review, /giveaway/entered | 200 | own titles | own | own | self | noindex (meta + `X-Robots-Tag`) | <40 |
| /dashboard, /admin, /add-property | 200 | serves the **home** snapshot (cleared by script) | home's | home's | **/** | `X-Robots-Tag: noindex`, robots.txt Disallow | – |
| /pricing/ (trailing slash) | **200** | duplicate of /pricing | | | /pricing | yes | – |
| /offer | 308 → /pricing | | | | | | |
| any unknown URL | **404** | Page Not Found \| Airola | | We couldn't find that page | /404 | noindex | 38 |

All titles are 28–54 characters and all descriptions 143–155: within limits and unique (the prerender script enforces uniqueness).

---

## 3. Verification of your summary

| # | Claimed item | Status | Evidence |
|---|---|---|---|
| 1a | Site was CSR, crawlers saw an empty page | **Fixed – VERIFIED** | Live `/` is 95,975 bytes of rendered HTML, 1,392 words in `<main>`; same for every route. [scripts/prerender.mjs](scripts/prerender.mjs) |
| 1b | Nav/footer were buttons or `href="#"` | **Fixed – VERIFIED** | [components/RouteLink.tsx](components/RouteLink.tsx) renders `<a href>`; live nav hrefs `/`, `/pricing`, `/blog`, `/#services`, `/giveaway`, `/testimonials`, `/about-us`, `/quote`; no `#`-only anchors found on any page |
| 1c | og:image relative | **Fixed – VERIFIED** | `https://airola.co.uk/og-default.png` (200, 106,830 bytes, 1200×630 declared) |
| 1d | No twitter:card | **Fixed – VERIFIED** | `summary_large_image` on every page; prerender fails without it |
| 1e | sameAs empty | **Fixed – PARTIAL** | `sameAs: ["https://www.instagram.com/airola.uk/"]` only ([components/LocalBusinessSchema.tsx:48](components/LocalBusinessSchema.tsx:48)). No GBP, Facebook, LinkedIn or directory profiles |
| 1f | Address only "Stratford, London" | **Still true – MISSING fix** | `addressLocality: 'Stratford, London'`, no postcode ([components/LocalBusinessSchema.tsx:24-29](components/LocalBusinessSchema.tsx:24)) |
| 1g | Images lacked width/height and lazy loading | **Fixed – VERIFIED** | All `<img>` on all live pages have width/height; both below-fold home images `loading="lazy"`; hero `fetchpriority="high"` |
| 1h | Favicon was the full logo | **Fixed – VERIFIED** | `favicon-32.png`, `icon-512.png`, `apple-touch-icon.png` in head ([index.html:19-21](index.html:19)) |
| 1i | robots.txt allowed all, sitemap, LocalBusiness, per-route titles, `lang="en-GB"` existed | **VERIFIED** | Live robots.txt, sitemap.xml, `<html lang="en-GB">` |
| 2.1 | Real `<a href>` links | **VERIFIED** | As 1b |
| 2.2 | Prerender; "if it fails, the normal build still deploys" | **PARTIAL / INCORRECT** | Prerender is live. The fallback was deliberately reversed in commit `feb9554` ("Make prerender fail the build instead of shipping the shell"): a prerender failure now **fails the deploy**. That is the safer choice, but your summary describes the old behaviour |
| 2.3 | Unique title/description/canonical; noindex on private routes | **VERIFIED** | Inventory above; private routes have meta robots noindex and `X-Robots-Tag: noindex` (curl of /login, /dashboard) |
| 2.4 | One H1 per page, alt on every image | **VERIFIED** | Exactly one H1 on every live page; no `<img>` without `alt` (hero is `alt=""`, decorative, correct) |
| 2.5 | sameAs, Service + OfferCatalog, FAQPage from visible FAQ, never Review/AggregateRating | **VERIFIED** | Service+OfferCatalog on /pricing; FAQPage on / and all 6 posts, built from the same arrays as the visible FAQ ([pages/LandingPage.tsx:39](pages/LandingPage.tsx:39)); no Review/AggregateRating anywhere |
| 2.6 | Sitemap with lastmod; robots open | **PARTIAL** | lastmod present, but hand-written: /pricing and / say `2026-11-16`, yet prices changed on 20 Nov (commit `cf61e06`). Sitemap is static, so it will keep drifting |
| 2.7 | llms.txt with services, prices, areas, guarantee, contact | **VERIFIED** | Live file identical to [public/llms.txt](public/llms.txt). Lists 8 areas, not the 9 you mention |
| 2.8 | Lazy-load private routes, preload hero | **VERIFIED, with a side effect** | `lazy()` in [App.tsx:32-40](App.tsx:32); hero WebP preload in live head. But the snapshot also captured `modulepreload` links for the lazy `NotificationCenter` and `ChatBot` chunks, so every page now preloads them (backlog QW6) |
| 2.9 | Area pages kept noindex until facts confirmed | **VERIFIED, but stalled** | Live with `noindex`; still blocked ~8 weeks on `[CONFIRM]` placeholders |
| 2.G | Guardrails: no hidden text, stuffing, AI-aimed text, fake reviews | **VERIFIED in code**, one caveat | No hidden text or stuffing found. Caveat: "Fully insured" and "team" claims are unverified facts (see §4.7). The 3 reviews are marked "Verified customer"; I cannot verify them |
| 3a | 26 Oct report: prerender in build, Lighthouse SEO 100, Home perf 80→91 | **VERIFIED as documented** | [audit/REPORT.md](audit/REPORT.md) (local lab runs; I could not re-measure) |
| 3b | Testimonials not prerendered | **OUTDATED** | Now prerendered: live /testimonials shows 3 reviews and "★ 4.7 from 3 host reviews" |
| 3c | Nothing merged or deployed | **OUTDATED** | All of it is live (Last-Modified 12 Dec 2026 20:08 GMT) |
| 4a | SEO polish prompt was run | **VERIFIED** | Commit `0c6d4da` "SEO polish: meta, schema, internal links, 404" (16 Nov); real 404 live |
| 4b | Cleaning-fee post published 4 Nov, rewritten in place | **VERIFIED** | Article `datePublished 2026-11-04`, `dateModified 2026-11-15`, one URL |
| 4c | Next topic: "What should an Airbnb cleaner check for damage and missing items?" | **MISSING** | Not written |
| 5 | Local SEO / Google Business Profile plan | **Cannot verify** | Nothing in code links to a GBP; no profile found by search. Needs manual check |
| 6a | Search Console: 11 clicks, 198 impressions, position 4.8 | **Cannot verify** | No GSC access. GSC verification tag is live ([index.html:6](index.html:6)) |
| 6b | Instagram bio uses contacts@ | **Cannot verify** | The site uses `contact@` everywhere; no `contacts@` on any live page |
| 6c | "AIROLA LIMITED" Companies House record | **Cannot verify** | My searches surfaced "AIROLAY LTD" (Luton) instead, not AIROLA LIMITED. Relationship to you unknown |
| 7 | Prices updated everywhere | **VERIFIED on the site** | Only £55/£75/£20/£49.50/£67.50 (plus giveaway £15/£25) on live pages, meta, JSON-LD and llms.txt. Ads and Google's cached "Premium from £65" snippet: not verifiable from here |

---

## 4. Detailed findings

### 4.1 Technical SEO – 8 / 10

**Good**
- Prerendered HTML on all public routes; build fails on any missing H1, title, canonical, OG tag, wrong robots rule, invalid JSON-LD or duplicate title/description ([scripts/prerender.mjs:131-152](scripts/prerender.mjs:131)).
- Redirects: `http://airola.co.uk/` → 308 → `https://airola.co.uk/`; `https://www.airola.co.uk/` → 308 → apex; `http://www.` → 2 hops (http→https on www, then www→apex). Acceptable; Vercel does this automatically.
- Real 404 status for unknown URLs (`/this-does-not-exist` → 404 with branded page, noindex).
- HTTPS with `Strict-Transport-Security: max-age=63072000`.
- Private routes: noindex meta + `X-Robots-Tag` + robots.txt Disallow.
- No orphan public pages: every indexable URL is linked from nav, footer or blog index.

**Problems**
- **Trailing-slash duplicates:** `/pricing/` returns 200 (same HTML, canonical /pricing). Canonical handles it, but a 308 is cleaner. Fix: QW1.
- **airola.uk does not resolve** (DNS NXDOMAIN). No canonicalisation issue, but the Instagram handle is @airola.uk and someone else could register it. Manual item M9.
- `/dashboard`, `/admin`, `/add-property` serve the home snapshot with canonical `/` and `X-Robots-Tag: noindex`. Mixed signal, but these are also Disallowed in robots.txt, so Google won't fetch them. Low priority.
- 404 page canonical points to `https://airola.co.uk/404` from any unknown URL. Harmless (noindex), but a 404 should carry no canonical. Low.
- **No security headers** beyond HSTS: no `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` (curl of `/`). Not a ranking factor, but cheap. QW8.
- Sitemap is hand-maintained and already stale on lastmod (§3, 2.6). Core C5.
- Footer column labels ("Airola", "Quick Links", "Contact", "Legal") are `<h2>`, so every page's outline includes four non-content H2s. Low.

### 4.2 On-page SEO – 6.5 / 10

**Good:** titles lead with the service and are unique; descriptions include price and USP; blog H1s are the exact question; FAQ answers are concise; internal linking from posts to /pricing and /quote is consistent (`/quote` has 13 in-content inbound links, `/pricing` 11).

**Problems**
- **Home H1 has no keyword or place:** "Flawless Airbnb Turnovers Every Check-Out." The title carries "East London", but the H1 is the strongest on-page relevance signal after the title. QW4.
- **Pricing H1 "Simple, Honest Pricing", Contact H1 "Contact Us", About H1 "Built for Hosts Who Value Peace of Mind":** generic. QW4.
- **Keyword cannibalisation (mild):** `/pricing` ("Airbnb Cleaning Prices, From £55") and `/blog/airbnb-turnover-cleaning-cost-london` ("Airbnb Turnover Cleaning Cost in London") target nearly the same query. Keep both, but make the roles explicit: the post answers the market question ("what does it cost in London"), /pricing is "Airola's prices". The post already links to /pricing; add a one-line "Our prices" box near the top of the post linking to /pricing. Low.
- **Thin pages:** About 147 words, Contact 45, Quote 222, Testimonials 234. Contact and About are exactly the pages AI systems and quality raters use to judge who you are. Core C3/C6.
- **No location targeting below "East London".** Area names appear only in a home section and FAQ ([pages/LandingPage.tsx:554](pages/LandingPage.tsx:554)). Core C1.
- Alt text is good and descriptive, but describes stock photos ("Two cleaners mopping the floor…"). See 4.7.

### 4.3 Local SEO – 3 / 10

- **Schema:** `LocalBusiness` with name, phone, email, logo, image, `priceRange "££"`, `makesOffer`, `sameAs` ([components/LocalBusinessSchema.tsx](components/LocalBusinessSchema.tsx)). Issues:
  - `address.addressLocality` is `"Stratford, London"`: locality should be one place; no `postalCode`.
  - `areaServed` lists only **3** places (built from `AREA_PAGES`), while the home page, chatbot, a blog FAQ and llms.txt list **8** (Stratford, Royal Wharf, Canary Wharf, Canning Town, Hackney Wick, Bow, Mile End, Leyton). The list is hard-coded in three places: [pages/LandingPage.tsx:554](pages/LandingPage.tsx:554), [components/ChatBot.tsx:18](components/ChatBot.tsx:18), [content/blog.ts:258](content/blog.ts:258).
  - No `openingHoursSpecification` (code comment already flags `[CONFIRM: opening hours]`).
  - `@id` is the bare homepage URL; a fragment id (`https://airola.co.uk/#business`) is the convention and avoids colliding with a future WebPage/WebSite node.
  - Note: schema.org has no `CleaningService` type. `LocalBusiness` is the correct choice here.
- **NAP:** Name "Airola", phone +44 7925 123219, email contact@airola.co.uk are consistent on every page, footer, schema and llms.txt. Address is "East London (Stratford), UK" in the footer. Consistent with a service-area business that hides its address. Off-site consistency: needs manual check (Instagram email mismatch you reported).
- **Area pages:** 3 exist, all noindex. 5 listed areas have none.
- **Google Business Profile:** not verifiable. No GBP link, `sameAs`, map embed or review link anywhere in the code.
- **Map:** none on any page.
- **Reviews:** 3 on-site reviews (Oliver H., Shoreditch; Tom R., Canning Town; Jonathan Newman, Bow, all October 2026). One is from Shoreditch, outside your listed areas. No third-party reviews found.
- **Citations:** none found by search (Yell, Bing Places, Apple, Checkatrade, Thomson Local). Needs manual check.

### 4.4 Structured data – 7.5 / 10

All JSON-LD on all live pages parses (validated by the build and by my parser). Blocks found:

| Type | Where | Verdict |
|---|---|---|
| LocalBusiness | every page | Valid. Fix address, areaServed, @id, hours (QW3) |
| FAQPage | /, 6 blog posts | Valid, mirrors visible FAQ (compliant). Google now shows FAQ rich results only for authoritative government/health sites, so expect no SERP feature; the markup still helps machines extract Q&A |
| Service + OfferCatalog | /pricing | Valid. `provider` references the LocalBusiness `@id` (good). `areaServed` is "East London" only |
| Article | 6 posts | Valid but **missing `image`** (recommended by Google for Article) and `author` is an Organization, not a person. QW7 |
| BreadcrumbList | posts, area pages | Valid |
| Organization, WebSite | – | **Not present.** WebSite is optional for a site this size; the LocalBusiness covers the entity |
| Review / AggregateRating | – | **Correctly absent.** The testimonials page shows "★ 4.7 from 3" visibly only. Self-hosted reviews of your own business are not eligible for review stars, and marking them up would risk a manual action. Keep it that way |

No guideline violations found.

### 4.5 Performance and Core Web Vitals – 7 / 10 (static analysis; not measured today)

- **Measured earlier (lab, local build, mobile):** Home 91, LCP 3.31s, CLS 0.000, TBT 0ms; Pricing 96; Quote 97 ([audit/REPORT.md](audit/REPORT.md), 26 Oct). Not re-measured: PSI quota exceeded today. No CrUX field data available to me.
- **JavaScript:** one main bundle, `index-DMC8s40g.js`, **181,328 bytes compressed over the wire** (curl, Accept-Encoding gzip/br) on every public page. [App.tsx:3](App.tsx:3) imports `db` (Supabase client) at the top level, so supabase-js ships on every public page even though only signed-in users and the review form need it. LCP risk on slow mobile is the JS, not the images. Core C4.
- **Unneeded preloads:** the prerendered head of every page carries `modulepreload` for `NotificationCenter`, `ChatBot`, `useFocusTrap`, `circle-check`, `trash-2`, `send` (live `/` head). These were injected at snapshot time and compete with the hero image. QW6.
- **Images:** good. WebP srcset, explicit dimensions, hero preloaded with `fetchpriority="high"`, below-fold lazy. Mobile hero 21–35 KB.
- **CSS:** 12,949 bytes compressed, render-blocking but small.
- **Fonts:** self-hosted variable woff2, latin subset preloaded. Fine.
- **Third parties:** none. Excellent for INP.
- **CLS:** 0.000 in the earlier lab run.

### 4.6 Mobile and UX – 8 / 10

- `viewport` meta present on all pages. Mobile sticky bar (Get a Quote, WhatsApp, Call, Chat) and 44px tap targets were fixed and documented in [audit/REPORT.md](audit/REPORT.md).
- Conversion path: home hero → "Get My Price in 60 Seconds" → /quote (no payment) → /quote/review. WhatsApp and phone are one tap from every page. This is a short, good path.
- Gaps: no click tracking to know which CTA works (4.10); the floating buttons still overlap content at tablet widths (open item 1 in the October report).

### 4.7 Content and E-E-A-T – 6 / 10

**Good:** pricing fully transparent with a worked example; clear inclusions; First-Clean Guarantee; 6 useful, specific posts; FAQ on home; "Illustrative image" labels on stock photos are honest.

**Problems**
- **No person behind the business.** About never names who runs Airola, has no photo of the owner, no story, no years of experience, no credentials. For a sole trader, a named owner is your strongest trust signal, for both customers and AI answers ("who is Airola?").
- **Claims to substantiate or correct:**
  - "Fully Insured" ([pages/LandingPage.tsx:157](pages/LandingPage.tsx:157), [components/Footer.tsx:32](components/Footer.tsx:32), [pages/LegalPage.tsx:53](pages/LegalPage.tsx:53)). If you hold public liability insurance, say who with and the cover level (e.g. "Public liability insurance with [insurer], £[X] cover"). If you don't, remove it: an unsupported claim is a CPRs/ASA risk, not just an SEO one.
  - "small East London team", "Our team arrives", "one reliable team" (e.g. [pages/LandingPage.tsx:293](pages/LandingPage.tsx:293), [pages/AboutUs.tsx:74](pages/AboutUs.tsx:74)) and the alt text "Two cleaners…". If you work alone or with occasional help, say so plainly; "owner-run" is a selling point.
- **No real photos.** All four homepage photos are stock. Before/after turnover photos (with host permission) would support the "photo proof" USP visually and give AI and image search something original.
- **No DBS / vetting statement.** If you have a basic DBS check, state it; hosts hand over keys.
- **Content gaps vs what ranks** (from §5): area-specific pages; "Airbnb cleaner damage and missing items check" (your planned topic); "how to choose / what to check before hiring an Airbnb cleaner in London" (brightonjournal.co.uk ranks for exactly this); a fair "cleaning company vs marketplace (Airtasker) vs freelancer" comparison; London 90-night rule and turnover planning.
- **Giveaway page** goes stale after 13 Dec (QW2).

### 4.8 GEO / AI visibility – 6.5 / 10

- **Crawler access – 10/10.** `User-agent: * Allow: /`; no AI bot blocked. Live test: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot and CCBot each received HTTP 200 and the full 38,957-byte /pricing page with its H1. No Vercel bot challenge.
- **llms.txt – present and accurate.** Services, prices, add-ons, rebook rule, 8 areas, guarantee, contact, page list, blog list. Missing: who runs the business, hours, response time, insurance facts. (llms.txt is a proposal that most AI search engines do not currently document using; treat it as cheap insurance, not a lever.)
- **Extractability – good.** Server-rendered text, question-style H1/H2s, short factual FAQ answers, explicit prices with units ("£55 for a 1-bed, +£20 per extra bedroom").
- **Entity clarity – weak.** AI answers cite entities they can corroborate across sources. Airola has one corroborating profile (Instagram), no GBP, no directory listings, no press, and a name that collides with Airalo. My searches for "Airola Airbnb cleaning London", `"airola.co.uk"` and `site:airola.co.uk` returned **no Airola results**; a March 2026 "five best Airbnb cleaning services in London" roundup (londonlovesbusiness.com) is the kind of page AI answers draw on, and Airola is not in it.
- **Citation-ready facts that are missing:** founding date, owner name, number of cleans done, insurance cover, hours, typical response time. Add only what is true.

### 4.9 Off-page and entity signals – 2 / 10 (mostly unverifiable)

- Verified: Instagram profile linked via `sameAs`.
- Not found by search: any backlink, directory listing, GBP, Yelp, Yell, Checkatrade, Bing Places, Apple Business Connect, press mention. **Needs manual check**; my search tool is not exhaustive and I had no backlink tool.
- Opportunities (all white-hat): GBP; Bing Places; Apple Business Connect; Yell; Nextdoor business page; Airbnb's co-host network (an Airbnb co-host page for Canary Wharf appeared in results; check whether a cleaner-only service can list); listicle inclusion (londonlovesbusiness.com and similar run "best Airbnb cleaners in London" roundups); local Facebook/WhatsApp host groups; Royal Wharf / Stratford residents' and landlord groups; partnerships with East London property managers.

### 4.10 Analytics and measurement – 2 / 10

- **Installed:** Google Search Console verification meta tag ([index.html:6](index.html:6)). Whether the property is verified and the sitemap submitted: cannot assess.
- **Missing:** any analytics (searched for gtag, googletagmanager, analytics, plausible, `@vercel/analytics`, clarity: none), conversion events (quote submitted, WhatsApp click, `tel:` click, email click), call tracking.
- **Cannot assess without GSC access:** indexed page count, queries, CTR, coverage errors, whether the £65 snippet has refreshed.

---

## 5. Competitive snapshot

Searches run today with my web search tool (not Google, US-hosted, so local rankings will differ from what a London user sees on Google; treat as indicative).

| Query | Who appears | Notes |
|---|---|---|
| Airbnb turnover cleaning East London | Airtasker (many area pages), emma-clean-hub-london.pages.dev, Gumtree ads | Airtasker has a page per neighbourhood (Bow, Hoxton, Aldgate, Temple Mills…) with live prices and reviews |
| Airbnb cleaning Stratford London | Airtasker (Stratford, Bow, Temple Mills), Fantastic Services /domestic-cleaning/stratford, taislaundry.carrd.co | No specialist Stratford Airbnb page ranks: **a gap Airola can fill** |
| Airbnb cleaning service Canary Wharf | londonlovesbusiness.com listicle (Better Maid, "specialises in Canary Wharf and E14", sends post-clean photo updates), Gumtree, Airtasker | Better Maid competes on your exact USP (photo updates) in your area |
| how much does Airbnb cleaning cost in London per turnover | Smoobu, girlabouttravel.co.uk, Airtasker cost guide, Pass the Keys, Houst, Guesty, Hostfully, GuestReady | Dominated by big PMS/management brands; your cost post competes on local specificity |
| Airola Airbnb cleaning London (brand) | Airtasker, TaskRabbit, listicles | **No Airola result** |

Sources: [Airtasker East London](https://www.airtasker.com/uk/cleaning/airbnb-cleaning/london/east-london/), [Airtasker Bow](https://www.airtasker.com/uk/cleaning/airbnb-cleaning/london/bow), [Fantastic Services Stratford](https://www.fantasticservices.com/domestic-cleaning/stratford), [Emma Clean Hub](https://emma-clean-hub-london.pages.dev/services/airbnb-cleaning/), [London Loves Business roundup](https://londonlovesbusiness.com/five-best-professional-airbnb-cleaning-services-in-london/), [Smoobu](https://www.smoobu.com/en/blog/airbnb-cleaning-fee-uk/), [Pass the Keys](https://www.passthekeys.com/en/blog/setting-the-right-airbnb-cleaning-fee-a-uk-hosts-guide), [Brighton Journal](https://brightonjournal.co.uk/what-to-check-before-hiring-airbnb-cleaners-in-london/).

**What they do better:** Airtasker wins on scale (one page per neighbourhood with real price ranges and review counts). Better Maid wins on proof (a cleans-completed count, an independent listicle mention). Fantastic Services wins on authority and a postcode-specific page (E15).

**Gaps Airola can realistically close:**
1. A genuinely specialist page per core area (Stratford/E15, Canary Wharf/E14, Royal Wharf/E16), with local detail no marketplace has (C1).
2. GBP + reviews, which marketplaces cannot win in the map pack (M1, M2).
3. Inclusion in "best Airbnb cleaners in London" roundups (G3).
4. Fixed, published prices (already a strength vs Airtasker's bid model) stated as citable facts.

---

## 6. Prioritised backlog

Impact H=3, M=2, L=1; Effort S=1, M=2, L=3. Sorted by impact ÷ effort inside each group.

### Quick wins (under 1 hour each)

| ID | Issue | Why it matters | Exact fix (file and change) | Impact | Effort | Priority |
|---|---|---|---|---|---|---|
| QW2 | Giveaway closes 13 Dec but stays indexable, in sitemap, llms.txt, nav and footer | A stale "Win a free clean… Closes 13 December" page in results and AI answers misleads hosts | After close: in [scripts/prerender.mjs](scripts/prerender.mjs) move `'/giveaway'` from `ROUTES` to `NOINDEX_ROUTES`; in [config/routes.ts](config/routes.ts) set `[Page.GIVEAWAY]: { …, noindex: !isGiveawayOpen() }` (import from `config/promos.ts`); delete the `/giveaway` `<url>` line in [public/sitemap.xml](public/sitemap.xml) and the line in [public/llms.txt](public/llms.txt); hide the Giveaway link in Navbar/Footer when `!isGiveawayOpen()`. Keep the page live for the winner announcement | H | S | **1** |
| QW3 | LocalBusiness: 3 areas vs 8, address format, @id, no hours | Area relevance and entity consistency across schema, page and llms.txt | Add to [config/areas.ts](config/areas.ts): `export const SERVICE_AREAS = ['Stratford','Royal Wharf','Canary Wharf','Canning Town','Hackney Wick','Bow','Mile End','Leyton'] as const;` and use it in LandingPage:554, ChatBot:18 and blog.ts:258. In [components/LocalBusinessSchema.tsx](components/LocalBusinessSchema.tsx): `'@id': \`${SITE_URL}/#business\``, `address: { '@type':'PostalAddress', addressLocality:'London', addressRegion:'Greater London', postalCode:'E15', addressCountry:'GB' }` (postcode district only, and only if accurate), `areaServed: SERVICE_AREAS.map(name => ({ '@type':'Place', name: \`${name}, London\` }))`, and after you confirm hours: `openingHoursSpecification: [{ '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens:'08:00', closes:'20:00' }]`. Update `provider: { '@id': … }` in [pages/PricingPage.tsx](pages/PricingPage.tsx) to the new @id | M | S | **2** |
| QW4 | Generic H1s on home, pricing, about, contact | H1 is a primary relevance signal | [pages/LandingPage.tsx](pages/LandingPage.tsx) H1: `Airbnb turnover cleaning in East London` and keep "Flawless Airbnb turnovers, every check-out." as the `<p>` beneath. [pages/PricingPage.tsx](pages/PricingPage.tsx): `Airbnb turnover cleaning prices`. [pages/AboutUs.tsx](pages/AboutUs.tsx): `About Airola`. [pages/ContactPage.tsx](pages/ContactPage.tsx): `Contact Airola`. (Prerender titles/descriptions unchanged.) | M | S | **2** |
| QW1 | `/pricing/` returns 200 duplicate | Consolidates URL variants | Add `"trailingSlash": false,` at the top level of [vercel.json](vercel.json) (Vercel then 308s `/pricing/` → `/pricing`) | L | S | 3 |
| QW6 | Lazy chunks modulepreloaded on every page | Competes with hero/LCP on mobile | In [scripts/prerender.mjs](scripts/prerender.mjs), just before reading `outerHTML`, add: `await page.evaluate(() => document.querySelectorAll('link[rel="modulepreload"]').forEach(l => l.remove()));` | L | S | 3 |
| QW7 | Article schema lacks `image`, author is an Organization | Article eligibility and E-E-A-T | In [pages/BlogPost.tsx](pages/BlogPost.tsx) Article block add `image: [DEFAULT_OG_IMAGE]` and, once you agree to be named, `author: { '@type':'Person', name:'[Your name]', url:\`${SITE_URL}/about-us\` }` | L | S | 3 |
| QW5 | Sitemap lastmod stale after price change | Recrawl hints | In [public/sitemap.xml](public/sitemap.xml) set lastmod `2026-11-20` for `/`, `/pricing`, `/quote`, and the cost and cleaning-fee posts (superseded by C5) | L | S | 3 |
| QW8 | No security headers | Trust/best practice (not ranking) | Add to `headers` in [vercel.json](vercel.json): `{ "source": "/(.*)", "headers": [ { "key": "X-Content-Type-Options", "value": "nosniff" }, { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }, { "key": "X-Frame-Options", "value": "SAMEORIGIN" }, { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" } ] }` | L | S | 3 |

### Core fixes

| ID | Issue | Why it matters | Exact fix (file and change) | Impact | Effort | Priority |
|---|---|---|---|---|---|---|
| C2 | No analytics or conversion tracking | Can't tell what works | Add Vercel Web Analytics (cookieless, no consent banner needed): `npm i @vercel/analytics`, then `import { Analytics } from '@vercel/analytics/react'` and render `<Analytics />` in [App.tsx](App.tsx); enable it in the Vercel dashboard. Track `quote_submitted`, `whatsapp_click`, `call_click` with `track()` (check your plan supports custom events). Alternative: GA4 with a consent banner | H | M | **1** |
| C1 | Area pages noindex; 5 areas have no page | The only way to rank for "[service] in [area]" | You supply per area: property types you actually clean there and typical check-out/check-in windows (2 facts each in [config/areas.ts:28-31](config/areas.ts:28)). I then add 250–400 words of genuinely local content per page (buildings/estates, key handover norms such as concierge collection, parking/transport, a real job photo), move the routes to `ROUTES` in prerender.mjs, the sitemap and llms.txt, and link them from home and Contact. Only build pages for areas with real, distinct content; cloned pages with the place name swapped are doorway pages | H | M | **1** |
| C3 | About page thin, anonymous; unproven "fully insured" and "team" claims | E-E-A-T, consumer trust, legal risk | Rewrite [pages/AboutUs.tsx](pages/AboutUs.tsx) to 400–600 words: your name and photo, why you started, how a turnover works, insurer and cover (or remove "Fully insured" from LandingPage:157, Footer:32, LegalPage:53), DBS if held, cleans completed if you track it. Replace "team"/"two cleaners" wording where it isn't accurate. Add `founder: { '@type':'Person', name:'…' }` to LocalBusiness | H | M | **1** |
| C6 | Contact page 45 words, no hours, no map | Local relevance and conversion | [pages/ContactPage.tsx](pages/ContactPage.tsx): add hours, typical reply time, all 8 areas with links to area pages, and (after GBP is live) the GBP map embed and a "Read our Google reviews" link | M | S | 2 |
| C5 | Static sitemap drifts | Accurate lastmod, no manual edits | Generate `dist/sitemap.xml` in [scripts/prerender.mjs](scripts/prerender.mjs) from `ROUTES`, with lastmod from each blog post's `dateModified` and the build date for other pages; delete [public/sitemap.xml](public/sitemap.xml) | L | M | 3 |
| C4 | 181 KB compressed JS incl. Supabase on every page | Mobile LCP and INP headroom | In [App.tsx](App.tsx) load `db` on demand: `const getDb = () => import('./db').then(m => m.db);` and call it inside `refreshData`, logout and notification handlers; do the same in the testimonials form. Verify with a Lighthouse run | M | M | 3 |

### Growth work

| ID | Issue | Why it matters | Exact fix | Impact | Effort | Priority |
|---|---|---|---|---|---|---|
| G1 | Missing content that hosts search for | Topical authority, AI citations | Write: (1) "What should an Airbnb cleaner check for damage and missing items?" (planned); (2) "What to check before hiring an Airbnb cleaner in London"; (3) "Airbnb cleaning company vs Airtasker vs a freelancer" (fair, factual); (4) "Planning turnovers around London's 90-night rule". Each in [content/blog.ts](content/blog.ts) with visible FAQ, plus sitemap and llms.txt entries | M | M | 2 |
| G2 | Few verifiable facts for AI answers | Citations need corroborated facts | Add a short "Airola at a glance" block to About and llms.txt: owner, founded, areas, prices, guarantee, insurance, hours, reply time. Only true facts | M | S | 2 |
| G3 | Not in any "best Airbnb cleaners in London" roundup | AI answers and searchers lean on these | Pitch londonlovesbusiness.com and similar with facts, a real customer quote and photos. No paid links | M | M | 2 |
| G4 | Real photos | Original images, trust, image search | Replace stock images with your own before/after turnover photos (with host consent), descriptive alt text, keep the WebP pipeline | M | M | 2 |
| G5 | Expand to all 8 areas | More local queries | After C1 works for 3 areas, add Canning Town, Hackney Wick, Bow, Mile End, Leyton only where you have real jobs and local detail | M | L | 3 |
| G6 | Brief mentions end-of-tenancy | Only rank for what you sell | Decide whether to offer end-of-tenancy/deep cleans. If yes, add it to pricing and build a service page; if no, leave it out of the strategy | ? | L | decide |

---

## 7. Needs manual action from you

| ID | Task |
|---|---|
| M1 | **Google Business Profile:** create or claim it as a service-area business, hide the address, set areas (the 8), primary category for cleaning (e.g. "House cleaning service" or "Cleaning service", whichever GBP offers that fits short-let turnovers), add services with prices, hours, website `https://airola.co.uk`, phone +44 7925 123219, real photos. Then send me the profile URL to add to `sameAs` |
| M2 | **Reviews:** after each clean, send the GBP review link by WhatsApp. Steady, real reviews. Never incentivise them (the giveaway must not be tied to reviews) |
| M3 | **Search Console:** confirm the property is verified, submit `https://airola.co.uk/sitemap.xml`, check Pages/Indexing for excluded URLs, and use URL Inspection → Request indexing on `/` and `/pricing` to refresh the "Premium from £65" snippet. Share a screenshot of Performance (last 28 days) so I can assess queries |
| M4 | **Citations, identical NAP everywhere:** Bing Places (can import from GBP), Apple Business Connect, Yell, Nextdoor, Thomson Local, Checkatrade or similar |
| M5 | **Instagram:** fix the bio email to `contact@airola.co.uk`, link to `https://airola.co.uk` |
| M6 | **Ads:** confirm ads show £55/£75 (you reported £45 on 23 Nov) |
| M7 | **Insurance and DBS:** tell me the insurer and cover, and whether you hold a DBS check, or confirm the claim should be removed |
| M8 | **Area facts:** for Stratford, Canary Wharf and Royal Wharf, give me property types and typical check-out/check-in windows, plus anything local you know (buildings, key handover), to unblock C1 |
| M9 | **Brand protection:** register airola.uk (currently unregistered or without DNS) and point it to airola.co.uk with a 301; check whether the "AIROLA LIMITED" Companies House record is yours |
| M10 | **Outreach:** contact roundup authors and local host groups (G3) |
| M11 | **Hours:** confirm opening hours for schema and GBP |

---

## 8. Items I could not verify

| Item | Why | What I need |
|---|---|---|
| Google index status and rankings | My search tool is not Google; it returned no airola.co.uk pages, which may just mean that engine hasn't indexed you | Search Console access or screenshots (Pages report, Performance) |
| Core Web Vitals field data, today's Lighthouse | PSI API quota exceeded; no CrUX data for a low-traffic site | A rerun of PSI later, or permission to install Lighthouse locally (`npx lighthouse`) |
| Backlinks, referring domains, traffic | Ahrefs and Similarweb connectors are not authorised | Authorise them via `/mcp`, or export from Search Console → Links |
| Google Business Profile existence and state | Not discoverable by search | The profile link or a screenshot |
| Instagram bio, ads copy, Google's cached snippet | Not fetchable reliably | Screenshots |
| Testimonials' authenticity ("Verified customer") | No access to booking records | Your confirmation that each review matches a real booking |
| "AIROLA LIMITED" Companies House record | Searches surfaced only "AIROLAY LTD" | The company number, if you have it |
