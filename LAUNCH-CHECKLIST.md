# Claratech website: launch & SEO checklist

Everything on this list is free. Tick items off as you go (`[ ]` → `[x]`).
Items marked 📨 are things to send to Claude so the website can be updated.

---

## 1. Fill in the website content (before launch)

- [ ] 📨 Replace the placeholders still on the site:
  - [x] Reply time: "We reply within 24 hours" (Solutions, Contact and the call-to-action bands)
  - [x] Stats on Home
  - [x] Founder name on the About page
  - [ ] Testimonials on Home (hidden until added to `TESTIMONIALS` in `src/pages/Home.tsx`; real client names and quotes, with their permission)
  - [x] FAQ answers on Home and Contact
  - [ ] Case study result on Portfolio: add a real, measured number
- [ ] Review the text of the 14 service and industry pages (`src/data/landing.ts`). Remove anything you don't actually offer.
- [ ] Review and edit the 6 articles (`src/data/articles.ts`).
- [ ] 📨 Author names and short bios (for example founder and tech lead) for articles. This builds Google's trust.
- [ ] 📨 Which ready-made products exist today (hospital, restaurant, school, jewellery, real estate, inventory or ERP)? Their pages will switch to "Book a demo".
- [ ] 📨 **Privacy Policy and Terms & Conditions.** Required once analytics is on (India's DPDP Act) and expected by Google Business Profile and directories. Send your details and the pages will be drafted for you to approve.
- [ ] 📨 **Contact form delivery.** Choose where enquiries should go: an email inbox via a free service such as Formspree or Web3Forms, Google Sheets, or your own backend. Right now the form only shows "sent".

## 2. Create the free accounts and collect the IDs

Paste each ID into `.env` (copy it from `.env.example`). Each line in that file explains where to find the ID.

- [ ] **Google Analytics 4** at analytics.google.com: create a property and a web data stream → copy the **Measurement ID** (`G-…`) into `VITE_GA_ID`
- [ ] **Microsoft Clarity** at clarity.microsoft.com: create a project → copy the **Project ID** into `VITE_CLARITY_ID`
- [ ] **Google Search Console** at search.google.com/search-console:
  - [ ] Add a **Domain** property (verified by DNS at your domain registrar). This is the best option because it covers www and non-www, http and https.
  - [ ] Optional: also add a **URL-prefix** property with the HTML-tag method → copy the content value into `VITE_GOOGLE_SITE_VERIFICATION`
- [ ] **Bing Webmaster Tools** at bing.com/webmasters → **Import from Google Search Console** (quickest), or use the meta-tag method → `VITE_BING_SITE_VERIFICATION`
- [ ] Run `npm run build`

## 3. Deploy and check the live site

- [ ] 📨 Tell Claude which host you're using (Netlify, Vercel, Cloudflare Pages, Hostinger/cPanel or another), so the right config file is added.
- [ ] Deploy the `dist/` folder.
- [ ] Check the live site:
  - [ ] `https://claratechitsolutions.com/solutions` shows the **Solutions** page (not Home) without a trailing `/`
  - [ ] A wrong address such as `/abc` shows the **404** page
  - [ ] `http://` and `www.` both redirect to `https://claratechitsolutions.com`
  - [ ] `/sitemap.xml`, `/robots.txt`, `/feed.xml` and `/llms.txt` all open
  - [ ] The hero video plays on your phone and laptop
- [ ] Run `npm run indexnow`. It should print `200` or `202`. Run it again after every deploy.

## 4. Submit to search engines

- [ ] Search Console → **Sitemaps** → submit `sitemap.xml`
- [ ] Search Console → **URL Inspection** → request indexing for Home and your most important pages (hospital, restaurant, school, ERP and custom software)
- [ ] Bing Webmaster Tools → **Sitemaps** → submit `https://claratechitsolutions.com/sitemap.xml`
- [ ] GA4 → Admin → **Events** → mark `generate_lead` as a **key event**
- [ ] GA4 → Admin → **Search Console links** → link your Search Console property
- [ ] Clarity → Settings → **Google Analytics integration** → connect GA4

## 5. Test the site with free tools

- [ ] **PageSpeed Insights** (pagespeed.web.dev): test Home and one landing page on mobile. Aim for green Core Web Vitals.
- [ ] **Rich Results Test** (search.google.com/test/rich-results): test a landing page and an article. The structured data should show no errors.
- [ ] **Schema validator** (validator.schema.org): the same pages.
- [ ] **Share previews:** paste the URL into a WhatsApp chat and into LinkedIn's **Post Inspector** (linkedin.com/post-inspector). The preview image should appear.

## 6. Local listings (biggest impact on "software company in Hyderabad")

- [ ] **Google Business Profile** at business.google.com:
  - [ ] Name exactly **Claratech IT Solutions**, the same everywhere online
  - [ ] Primary category **Software company**; add relevant secondary categories (for example Website designer, Internet marketing service)
  - [ ] Address: use a real, verifiable address. If you have no public office, choose **service-area business** and hide the address. Never use a virtual office.
  - [ ] Phone **+91 62810 55415**; website `https://claratechitsolutions.com`
  - [ ] Add every service (ERP, hospital software and so on) with a short description
  - [ ] Upload a logo, a cover photo, office and team photos, and project screenshots
  - [ ] Post an update every week (a new article, a project or an offer)
  - [ ] Copy your **review link** to share with clients
- [ ] **Bing Places for Business** (bingplaces.com): import from Google Business Profile
- [ ] **Apple Business Connect** (businessconnect.apple.com): free; covers Apple Maps and Siri

> Use the **same name, address, phone and website** on every platform below. Inconsistent details weaken local rankings.

## 7. Social profiles

- [x] **LinkedIn company page**, plus the founders' personal profiles listing Claratech as their employer
- [ ] **YouTube channel** for software demos and walkthroughs
- [x] **Instagram** and **Facebook** business pages
- [x] **X** (optional)
- [ ] Use the same logo, a short description and the website link on all of them
- [x] 📨 Send all the profile URLs so they can be linked from the website and its structured data (`sameAs`)

## 8. Directories (free listings)

Fill every profile completely: description, services, portfolio, photos and website.

- [ ] **Clutch** (clutch.co): the most important for B2B software
- [ ] **GoodFirms** (goodfirms.co)
- [ ] **DesignRush** (designrush.com)
- [ ] **Justdial**
- [ ] **Sulekha**
- [ ] **IndiaMART**
- [ ] **TradeIndia**
- [ ] **Crunchbase** (company profile)
- [ ] Keep a spreadsheet of every listing with its URL and login

## 9. Reviews

- [ ] Ask every past and current client for a **Google review** (send your review link on WhatsApp)
- [ ] Ask 2–3 happy clients for a **Clutch** review (Clutch contacts them to verify)
- [ ] Reply to every review, positive or negative, within a few days
- [ ] Never buy or write fake reviews. Google removes them and can suspend the profile.

## 10. Content routine (ongoing)

- [ ] **One article a week**, reviewed by someone with real project experience. Topic ideas: "Hospital software cost in India", "ERP for distributors", "Restaurant POS vs aggregator tablets", "How to automate fee reminders"
- [ ] 📨 **Case studies** of real projects (Gemraksha, Veda Gastro, Yummy Dosa, Kavi Consulting and others) with client permission: problem, solution, result, screenshots
- [ ] **LinkedIn**: 2–3 posts a week (project learnings, a short version of each article)
- [ ] **YouTube**: short demos of software you've built (blur client data)

## 11. Weekly & monthly checks

**Every week (15 minutes)**
- [ ] Search Console → **Pages**: any "not indexed" errors?
- [ ] GA4: how many `generate_lead` events, and from which pages?
- [ ] Clarity: watch 3–5 session recordings of visitors who reached the Contact page

**Every month**
- [ ] Search Console → **Performance**: find pages with many impressions but a low click rate, and improve their titles and descriptions
- [ ] Find search queries you appear for but have no page or article about, and write about them
- [ ] Update one older article with new information (and change its `updated` date)
- [ ] Re-run PageSpeed Insights on Home and one landing page

---

### Summary: what to send to Claude 📨
1. Hosting provider
2. Placeholder values (reply time, stats, founder, testimonials, FAQ answers, case study numbers)
3. Which ready-made products exist
4. Privacy policy and terms details
5. Contact form delivery choice
6. Author names and bios
7. Social profile URLs (after creating them)
8. Case study details (with client permission)
