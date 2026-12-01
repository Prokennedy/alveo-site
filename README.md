# ALVEO launch site

Pre-launch brand site with an email waitlist. Plain HTML, no build step. Hosted on Cloudflare Pages from this repository: every push to `main` goes live in about a minute.

## What is where

| File | What it does |
| --- | --- |
| `products.js` | Every piece, photo, the ribbon text and social links. **This is the file you edit.** |
| `img/` | Photos. JPG, about 1200 px wide, 4:5 portrait for product shots. |
| `index.html` | Layout, styles and page logic. Rarely needs touching. |
| `functions/api/waitlist.js` | Saves waitlist signups (runs on Cloudflare). |

## Add or swap a piece

1. Put the photos in `img/`.
2. In `products.js`, copy one block in `products`, change the words, and list the photo file names in `imgs`. The first photo is the card image.
3. Commit and push.

A piece with no photos still shows, with a stone placeholder, so a design can be listed before its shots are ready. The piece count, filters and "sits well with" rows update on their own.

## Go live (one time)

1. **Cloudflare Pages**: Workers & Pages > Create > Pages > Connect to Git > pick this repository. Framework preset: None. Build command: leave empty. Output directory: `/`. Deploy.
2. **Waitlist storage** (Pages project > Settings):
   - Variables and Secrets > add secret `KIT_API_KEY` with a Kit v4 API key (Kit > Settings > Developer). Signups are added to Kit with the tags `source:alveo-waitlist` and `brand:alveo`.
   - Recommended as well: Storage & Databases > KV > create a namespace called `alveo-waitlist`, then Settings > Bindings > add KV binding named `WAITLIST`. This keeps which piece each person asked about and which link sent them.
   - Optional: secret `ADMIN_KEY` (any long random text). Then `https://your-site/api/waitlist?key=THAT_TEXT` downloads the list as a spreadsheet.
   - Redeploy after changing settings (Deployments > Retry deployment).
3. **Analytics**: Pages project > Metrics > Web Analytics > Enable. No code change needed. It is cookie-free, so no cookie banner.
4. **Domain**: Pages project > Custom domains > Set up a domain.

## Tracking which creator sent a signup

Give each creator a link ending in `?ref=theirname`, for example `https://your-site/?ref=maya`. The name is saved with every signup that comes through that link (needs the KV store from step 2).

## Before launch, confirm these claims

The site says "Made in the U.S." and "solid 316L stainless steel". The FTC standard for an unqualified "Made in USA" claim is that all or virtually all of the product is made here, including chain, magnets and plating. If any of that is imported, change `madeIn` in `products.js` to something like "Finished in the U.S." or leave it empty to remove the claim everywhere.

## Preview on your own computer

Open `index.html` in a browser. Everything works except saving signups, which needs Cloudflare.
