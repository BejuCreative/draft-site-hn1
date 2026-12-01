# Redirects: how to apply them

## What is redirects.csv?

`redirects.csv` is a list of old web addresses (from the previous version of the website) and the new address each one should send visitors to. It sits next to this file.

Columns:

- `old_path`: the old address, without the domain (for example `/about-dr-judy`).
- `new_path`: where it should go on the new site (for example `/about/`).
- `status`: `301` means "send visitors to the new address". `KEEP` means "leave this address alone". These are the checkout, payment and file addresses that must keep working exactly as they are, so do NOT redirect them.
- `note`: a short comment. Rows marked `check` need a human decision. Rows saying "consider migrating this post (ranks?)" are old blog posts that have no page on the new site yet.

Rows ending in `*` (like `/images/*`) are wildcards: they cover everything under that address.

## Why redirects matter

- Google has spent years learning the old addresses. A "301" redirect tells Google "this page moved permanently", so most of the search ranking carries over to the new page. Without it, those pages show as "not found" and the ranking is lost.
- People have old links saved in emails, social posts, other websites, bookmarks and podcast show notes. Redirects make those links still work instead of showing an error.
- The `KEEP` rows protect the checkout and payment pages. A redirect on those could break purchases.

## Before you start

1. Open `redirects.csv` in Excel or Google Sheets and read the rows marked `check`. Decide where each should go and edit the `new_path` if needed.
2. Only apply the rows with status `301`. Skip the `KEEP` rows.
3. Old blog posts that point to `/articles/` are a fallback. If you add the post to the new site later, change its row to point to the new page. Posts that earn search traffic are the best ones to migrate first.
4. Use only the path, not the full web address, unless your host asks for the full one (Cloudflare does).

## How to apply them on common hosts

Replace the example paths with the real rows from the file.

### Netlify (`_redirects` file in the site's publish folder)

```
/about-dr-judy   /about/   301
/blog/narcissistic-abuse-by-proxy   /articles/narcissistic-abuse-by-proxy/   301
```

### Vercel (`vercel.json` in the project root)

```
{ "redirects": [
  { "source": "/about-dr-judy", "destination": "/about/", "permanent": true },
  { "source": "/blog", "destination": "/articles/", "permanent": true } ] }
```

### Apache (`.htaccess` file)

```
Redirect 301 /about-dr-judy /about/
Redirect 301 /blog /articles/
```

(Note: with Apache, `Redirect 301 /blog` also catches everything starting with `/blog/`, so put the specific post lines above it.)

### Nginx (inside the `server { }` block of the site config)

```
location = /about-dr-judy { return 301 /about/; }
location = /blog { return 301 /articles/; }
```

Reload Nginx after saving.

### WordPress (the "Redirection" plugin)

Go to Tools > Redirection > Add New. Then:

```
Source URL: /about-dr-judy      Target URL: /about/      Type: 301 - Moved Permanently
```

The plugin also has Import/Export: Tools > Redirection > Import accepts a CSV with source and target columns, so you can load many rows at once.

### Cloudflare (Bulk Redirects)

Go to Rules > Redirect Rules > Bulk Redirects. Create a list, then add each row. Cloudflare wants the full address:

```
Source: https://www.healingnarcissisticwounds.com/about-dr-judy
Target: https://www.healingnarcissisticwounds.com/about/    Status: 301
```

You can upload the CSV into the list (after adding the domain in front of each path), then turn on the rule that uses the list.

## Test after launch

1. Open 5 old addresses in your browser, for example: `/about-dr-judy`, `/free-consultation`, `/healing-from-narcissistic-abuse-course`, `/blog`, and one old blog post from the list.
2. Check each one lands on the new page listed in `redirects.csv` and shows no error.
3. Open the `KEEP` pages (`/pay-session`, `/healing-programs-bundle`, `/episodes`, the free sample PDF) and confirm they still work, including a test checkout if possible.
4. A few days later, in Google Search Console, look at the "Pages" report for new "Not found (404)" entries and add a redirect row for any real old page that shows up.
