# Integration guide: bring the new design into the existing site

This guide is for the developer (or bot) who looks after **healingnarcissisticwounds.com**.

**The plan:** keep the current site and everything it runs. Restyle it with the new design, section by section. Nothing working gets replaced.

This folder is a complete static build of the new design. Use it as the **design source**: copy the styles, fonts, images and section HTML into the existing site's pages and templates.

---

## 1. Keep these exactly as they are

These are the site's working machines. The new design only changes how pages look around them.

- Email gates (sign-up before a free video or download).
- The Rebecca100 gift page.
- The affiliate system.
- The members area.
- The quiz.
- Spam protection on forms.
- The checkout and payment addresses (`/authorize-checkout?...`, `/healing-programs-bundle`, `/pay-session`).
- The radio show episodes (`/episodes`).
- Any login, account or admin pages.

If a page runs one of these, restyle the page around it and leave the machine as it is.

## 2. Files to bring over

| What | Where in this folder | Notes |
|---|---|---|
| All styles | `css/site.css` | One file. Design tokens are at the top (`:root`). The final block (marked "v6") holds the mobile fixes. |
| Fonts | `fonts/*.woff2` | Cinzel (capitals), Cormorant Garamond (headings, plus italic), Manrope (body), Special Elite (the typewriter line). Paths in the CSS are `../fonts/`. |
| Images | `img/` | Book covers, journal pages, the hero woman, Dr. Judy photos. |
| Video | `media/intro-video.mp4` | The "Meet Dr. Judy" video. |
| Free sample | `Be_The_Cause_Free_Sample.pdf` | Root file, linked from the books section. |
| Scripts | `js/site.js` (every page) · `js/hero.js`, `js/chapters.js`, `js/flipbook.js` (home page only) | Plain JavaScript, no build step. |
| Animation libraries (CDN) | GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13 | Script tags are in each page's `<head>`/end of body. The site still works without them; it just doesn't animate. |

### Avoid style clashes with the existing app

`css/site.css` sets a few global rules: `box-sizing`, `body` font and colour, zero margins on headings, lists without bullets, `img { max-width: 100% }`, and `html, body { overflow-x: clip }` (lines 43–62).

If these clash with the existing app (members area, quiz), load `site.css` **only on the restyled public pages**, or put the new sections inside one wrapper element and scope the global rules to it.

## 3. Design tokens

All colours, fonts and spacing are CSS variables in `:root` at the top of `css/site.css`.

| Token | Value | Use |
|---|---|---|
| `--plum` | `#4F1A2C` | Headings, main buttons |
| `--plum-2` | `#6F2A40` | Button hover, accents |
| `--gold` | `#B98A5C` | Lines, bullets, price "$" |
| `--gold-2` | `#E3BE8F` | Gold on dark backgrounds |
| `--gold-ink` | `#7A5232` | Small capital labels ("eyebrows") |
| `--cream` / `--paper` / `--paper-2` | `#F3E7E3` / `#F8F0EC` / `#FBF6F2` | Page backgrounds |
| `--blush` / `--peach` / `--rose` | `#E5CAC4` / `#DDB8B0` / `#C79A98` | Soft section backgrounds |
| `--ink` / `--ink-soft` | `#3b2229` / `#6a4c52` | Body text |
| `--choc-1` → `--choc-2` | `#5D3B43` → `#47292F` | Header band (gradient) |
| `--serif` | Cormorant Garamond | Headings (`.h2`, `.h3`) |
| `--caps` | Cinzel | Small capital labels, the header title |
| `--sans` | Manrope | Body text, buttons |
| `--gut` | `clamp(16px, 4vw, 40px)` | Page side padding |
| `--hh` | `150px` | Header height (used for scroll offsets) |
| `--emboss` | layered shadow | Cards (price card, booklet card) |

Buttons: `.btn` plus one of `.btn-plum` (main), `.btn-gold`, `.btn-ghost`. Sizes are `.btn-sm` and `.btn-lg`.

## 4. Page map: sections and where her machines go

Each page is built from `<section>` blocks. Copy a section's HTML as one piece. Class names match `site.css`.

| Page | Sections, top to bottom | Where existing features sit |
|---|---|---|
| Home `/` | `.hero` (curtain + woman animation, video, buttons) → `.intro-strip` → `#books` → `.press` → `.greviews` → `#recognize` → `#journey` (healing-journey story) → `#mindmap` → `#journal` (flipbook) → `#chapters` → `#reclaim` → `#program` (price card + bundle) → `#sessions` → `#meet` (Dr. Judy) → `#divorce` → `#more` | The hero video's "Watch the full introduction" form (`#gateForm`) is where **her email gate** plugs in (see section 5). The quiz can link from `#recognize` or `#more`. |
| Program `/program/` | `.page-hero` → `#program` | Buy button → existing checkout (`program=narcissistic`). |
| Books `/books/` | `.page-hero` → `#books` | The "Pre-register" boxes (`form.waitlist`) → **her email list** (section 5). |
| Holiday booklet `/products/holiday-feuding/` | `#booklet.pd-hero` → `.pd-fit` → `.pp-open` (what's inside) → `.pd-author` → `.booklet` → `#pdCross` | Buy button → existing checkout (`program=thanksgiving-feuding`). The Rebecca100 gift page stays as it is; link to it from here if wanted. |
| Free video `/free-video/` | `.page-hero` → `.fv` | `#gateForm` → **her email gate**. |
| Request a session `/request-session/` | `.page-hero` → `#request` | `#requestForm` → **her contact form with spam protection** (section 5). |
| About `/about/` | `.page-hero` → `#about` | No machines. |
| Articles `/articles/` + 4 article pages | `.page-hero` → `#articles` / article body | No machines. |
| Divorcing a Narcissist `/divorcing-a-narcissist/` | `.page-hero` → `.dv-page` → `#divorce` | Bundle link → `/healing-programs-bundle`. |
| Frostbitten bonus `/frostbitten-video/` | Video page for booklet buyers | Keep it `noindex`. It can sit behind her buyer gate. |

The header (`.site-header.hb5`, with the menu and "Get the video program" button) and the footer are the same on every page.

## 5. Forms: connect them to her existing machines

The static build has no server. Its forms open the visitor's email app (`mailto:`) as a placeholder. In the integrated site, point each one at the existing handler. Keep the form's class names so the design still applies.

| Form | Pages | Now (static) | Change to |
|---|---|---|---|
| `#gateForm` ("Watch the full introduction") | Home hero, `/free-video/` | Opens the full Vimeo video. No email is asked for. | Her **email gate**: collect the email, then show the video. The handler is in `js/site.js` (~line 540). |
| `form.waitlist` (`data-waitlist="…"`) | `/books/` (×2 books) | `mailto:` with "Waitlist: <book>" | Her **email list / pre-registration** sign-up. Handler: `js/site.js` (~line 598). |
| `#requestForm` | `/request-session/` | `mailto:` with the visitor's details | Her **contact / session form with spam protection**. Handler: `js/site.js` (~line 581). |

The contact address used by the placeholders is `CONTACT_EMAIL` at the top of `js/site.js`.

## 6. Every buy link in the design

Only these checkout addresses are used. All are on her existing system.

| Link | Product | Count |
|---|---|---|
| `/authorize-checkout?program=narcissistic` | Healing from Narcissistic Abuse video program, $497 | 10 |
| `/authorize-checkout?program=thanksgiving-feuding` | Holiday Feuding booklet ("The Narcissistic Ice Queen"), $9.99 | 7 |
| `/healing-programs-bundle` | Both programs bundle, $695 | 2 |
| `/pay-session` | Paying for a session | 1 |

The book *Be the Cause* links to Amazon (`a.co/d/0dzZqwvJ`). There is **no** `program=book` link anywhere in the design, so no buy button points to a product that doesn't exist.

## 7. Good to know

- **Mobile is tested.** All 16 pages were checked at 320, 360, 375, 390, 393, 414 and 430 px wide in Chrome and Safari (WebKit) engines. Nothing runs off the right edge.
- **Holiday items switch themselves off after January 1** (elements with `data-until`, handled at the end of `js/site.js`).
- **Structured data** (JSON-LD) is in each page's `<head>`. Copy it with the page so Google keeps the rich results.
- **SEO:** `sitemap.xml`, `robots.txt`, `llms.txt` and `redirects.csv` are in the root. Use them only if the page addresses change. If the existing addresses stay, the redirects aren't needed.
- **Not part of the website:** `HANDOVER.md`, `INTEGRATION.md`, `REDIRECTS_HOWTO.md` and `redirects.csv` are notes. Don't publish them as pages.
