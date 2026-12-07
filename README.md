# ALVEO launch site

Pre-launch brand site with an email waitlist, voting on future-drop pieces, and a suggestions page. Plain HTML, no build step. Hosted on Cloudflare Pages from this repository: every push to `main` goes live in about a minute.

## What is where

| File | What it does |
| --- | --- |
| `products.js` | Every piece, photo, the ribbon text and social links. **This is the file you edit.** |
| `img/` | Photos. JPG, about 1200 px wide, 4:5 portrait for product shots. |
| `index.html` | Layout, styles and page logic. Rarely needs touching. |
| `functions/api/waitlist.js` | Saves waitlist signups (runs on Cloudflare). |
| `functions/api/feedback.js` | Saves votes on pieces and "What would you like to see?" suggestions (runs on Cloudflare). |

## Add or swap a piece

1. Put the photos in `img/`.
2. In `products.js`, copy one block in `products` (Drop 01) or `future` (Future drops page), change the words, and list the photo file names in `imgs`. The first photo is the card image. To move a piece between drops, cut its block from one list and paste it in the other.
3. Commit and push.

A piece with no photos still shows, with a stone placeholder, so a design can be listed before its shots are ready. The piece count, filters and "sits well with" rows update on their own.

## Go live (one time)

1. **Cloudflare Pages**: Workers & Pages > Create > Pages > Connect to Git > pick this repository. Framework preset: None. Build command: `exit 0` (this is what makes the `/api` functions deploy). Output directory: `/`. Deploy.
2. **Waitlist storage** (Pages project > Settings):
   - Variables and Secrets > add secret `KIT_API_KEY` with a v4 API key from the ALVEO Kit account (Kit > Settings > Developer). Every email is added to Kit and tagged. The tags are created in Kit by the site the first time each is needed, so there is nothing to set up in Kit.
   - **Required for feedback:** Storage & Databases > KV > create a namespace called `alveo-waitlist`, then Settings > Bindings > add KV binding named `WAITLIST`. Votes and suggestions are saved only here. It also keeps which piece each person asked about and which link sent them.
   - Secret `ADMIN_KEY` (any long random text). It unlocks the downloads in the next section.
   - Redeploy after changing settings (Deployments > Retry deployment).
3. **Analytics**: Pages project > Metrics > Web Analytics > Enable. No code change needed. It is cookie-free, so no cookie banner.
4. **Domain**: Pages project > Custom domains > Set up a domain.

## What lands in Kit

Every email the site collects goes to Kit: the waitlist forms, "Notify me" and "Email me if you make it" on a piece, and the idea form when an email is given. Each subscriber gets these tags, which you can use to build segments:

| Tag | Meaning |
| --- | --- |
| `alveo:waitlist` | Everyone |
| `alveo:src:hero`, `footer`, `modal`, `notify`, `piece`, `future`, `ideas` | Which form they used |
| `alveo:piece:<piece>` | A piece they asked to be notified about, or picked as most exciting |
| `alveo:vote:<piece>:love`, `maybe` or `pass` | Their vote on a piece |

Votes are tagged for anyone who has given an email in the same browser, whether they voted before or after joining. A changed vote replaces the earlier vote tag. Votes from people who never give an email, vote comments and idea text have no subscriber to attach to, so they stay in the KV store and come out through the download links below.

## Tracking which creator sent a signup

Give each creator a link ending in `?ref=theirname`, for example `https://your-site/?ref=maya`. The name is saved with every signup that comes through that link (needs the KV store from step 2).

## Reading the feedback

With `ADMIN_KEY` set, each of these links downloads a spreadsheet (replace `THAT_TEXT` with the key):

| Link | What you get |
| --- | --- |
| `https://your-site/api/waitlist?key=THAT_TEXT` | Waitlist emails, with the pieces each person asked about |
| `https://your-site/api/feedback?key=THAT_TEXT&type=tally` | Love it / Maybe / Not for me counts per piece, most loved first |
| `https://your-site/api/feedback?key=THAT_TEXT&type=votes` | Every vote with its comment |
| `https://your-site/api/feedback?key=THAT_TEXT&type=ideas` | Every "What would you like to see?" suggestion |

Votes need no email. Each browser gets one vote per piece, and voting again replaces the earlier vote. Voting is on every piece page (Drop 01 and future) and on the Future drops page.

## Claims the site holds back

The site shows no prices and makes no "Made in USA", waterproof, surgical-grade or hypoallergenic claims. `madeIn` in `products.js` is empty on purpose. Fill it in only once the supply chain is confirmed: the FTC standard for an unqualified "Made in USA" claim is that all or virtually all of the product is made here. The footer says the images are concept renders.

## Preview on your own computer

Open `index.html` in a browser. Everything works except saving signups, votes and suggestions, which need Cloudflare.
