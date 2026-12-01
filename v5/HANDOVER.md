# Healing Narcissistic Wounds: new website handover

This folder is the complete new website for **healingnarcissisticwounds.com**. It is plain HTML, CSS and JavaScript, with no build step and no database.

Steps marked **[needs your account]** must be done by someone with access to that account.

---

## 1. Upload the site [needs your hosting account]

1. Take a backup of the current site first. That way you can switch back if anything goes wrong.
2. Upload **everything inside this folder** to the root of the website, so `index.html` sits at `https://www.healingnarcissisticwounds.com/index.html`.
   - Keep the folder structure exactly as it is (`about/`, `articles/`, `css/`, `js/`, `img/`, `fonts/`, `media/` and so on).
   - Do **not** upload these files. They are notes for your team, not web pages: `HANDOVER.md`, `REDIRECTS_HOWTO.md`, `redirects.csv`.
3. Keep these working on your side. The new site links to them, and they are part of your existing checkout system, so do not delete them:
   - `/authorize-checkout?program=narcissistic` ($497 video program)
   - `/authorize-checkout?program=thanksgiving-feuding` ($9.99 booklet)
   - `/healing-programs-bundle` ($695 bundle)
   - `/pay-session`
   - `/Be_The_Cause_Free_Sample.pdf`
   - `/episodes`
4. Set **404.html** as the "page not found" page. Most hosts pick it up automatically from the site root. If yours doesn't, look for "custom 404 page" in the host settings.

## 2. Add the redirects [needs your hosting account]

**This is the most important step for keeping your Google rankings.** Your current site has pages and blog posts that people and Google already know (for example `/about-dr-judy` and `/blog/...`). Some of them have new addresses on the new site.

- **`redirects.csv`** lists every old address and where it should go. `301` means "moved permanently, send people to the new page". `KEEP` means "leave this address as it is".
- **`REDIRECTS_HOWTO.md`** shows how to add them on common hosts. It covers Netlify, Vercel, Apache, Nginx, WordPress and Cloudflare.
- **After launch,** open 5 old addresses from the list and check that each one lands on the right new page.

The 4 articles that were on the old blog are now pages on the new site:
- `/articles/why-cant-i-leave-narcissist-trauma-bond/`
- `/articles/how-childhood-wounds-make-you-vulnerable-to-narcissistic-abuse/`
- `/articles/narcissistic-abuse-by-proxy/`
- `/articles/divorcing-a-narcissist-be-prepared/`

The other blog posts currently redirect to `/articles/`. If some of them bring in traffic, they can be moved over as new article pages later.

## 3. Search engines

- **Nothing to remove.** The site is ready to be found by Google: every public page can be indexed, and `robots.txt` allows search engines.
- **One page is hidden on purpose:** `/frostbitten-video/` is the booklet buyers' bonus video. It carries `noindex` so it doesn't show up in Google. Please keep it that way.
- **`/products/thanksgiving-feuding/`** is a small forwarding page to the new booklet page. It is also `noindex`, which is correct.
- **[needs your Google account] Google Search Console:**
  1. Go to https://search.google.com/search-console and add (or open) the property for `healingnarcissisticwounds.com`.
  2. Under **Sitemaps**, submit `https://www.healingnarcissisticwounds.com/sitemap.xml`. It lists all 14 public pages.
  3. Use **URL Inspection** on the home page and request indexing.
  4. Check **Pages** for errors over the next 1–2 weeks.
- **Structured data:** every page already includes it, so Google understands the content. It covers Dr. Judy (licensed psychologist, PSY14817), the Psychological Healing Center in Sherman Oaks, the articles, the books, and the program, booklet and bundle with prices. You can check any page at https://search.google.com/test/rich-results.

## 4. Analytics [needs your analytics account]

The site has no tracking code yet, so you can connect your own:
- **Google Analytics 4:** create a GA4 property and copy its "Google tag" snippet. Paste it just before `</head>` in every `index.html`, plus `404.html`.
- **Other tools** (Meta Pixel and so on) go in the same place.
- After adding it, open the site and check that a visit appears in the tool's "realtime" view.

## 5. Forms

- **The "Pre-register" boxes** (books) and **the session request form** don't send data to a server. When someone submits, their own email app opens with a pre-filled message to Dr. Judy's address, and they press send.
- To collect sign-ups automatically instead (for example into an email list), connect the forms to an email tool. Change `CONTACT_EMAIL` and the form handlers in `js/site.js`, or replace the forms with your email tool's embed code.

## 6. Good to know

- **Fonts are stored in the site** (`/fonts/`), including the typewriter font used for "Encode past · Decode present · Recode future".
- **The bonus video** on `/frostbitten-video/` plays from Google Drive. Keep that Drive file shared as "anyone with the link".
- **The favicon** is built into each page, and `favicon.svg` is also in the root.
- **The home page animation** (the silk curtain and the woman) is the heaviest part of the site. It runs smoothly on modern phones. If you ever see slow loading on older phones, it can be simplified later.
