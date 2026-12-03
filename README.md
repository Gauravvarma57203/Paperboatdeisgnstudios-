# Paperboat Design Studios — website

The single-page studio site for Paperboat Design Studios Pvt. Ltd., Mumbai.
React 19 + Vite, plain CSS Modules, videos from Vimeo. No backend: the contact form opens WhatsApp or the visitor's mail app.

---

## 1. Run it on your computer

You need **Node.js 20.19+ or 22.12+** (check with `node -v`).

```powershell
npm install        # once, after cloning or when package.json changes
npm run dev        # dev server with live reload → http://localhost:5173
```

Open http://localhost:5173 in the browser. Don't open `index.html` directly — it won't work.

To try it on your phone over the same Wi-Fi: `npm run dev -- --host`, then open the "Network" address it prints.

## 2. Build for the web

```powershell
npm run build      # creates the dist/ folder — this is the whole website
npm run preview    # serves dist/ at http://localhost:4173 to check the build
```

`dist/` is plain static files (HTML, CSS, JS, images). Any web host can serve it — no Node.js needed on the server.

Optional check that all 20 Vimeo links parse and keep their privacy hash:

```powershell
npm run test:vimeo
```

## 3. Before going live: set the site address

Open `.env` and set the live address (with `https://`, no trailing slash), then rebuild:

```
VITE_SITE_URL=https://www.your-domain.com
```

This makes link previews (WhatsApp, LinkedIn, X, Facebook) show the Paperboat card (`public/og-image.jpg`).
On Vercel/Netlify you can set `VITE_SITE_URL` in the project's environment variables instead.

## 4. Where to change things

| What | File |
|---|---|
| The 20 videos (titles, categories, descriptions, Vimeo links) | `src/data/works.js` |
| All other text: hero, sections, capabilities, directors, awards, contact details, addresses, footer | `src/data/site.js` |
| Social links (footer) | `SOCIAL` in `src/data/site.js` — an empty `url` shows a greyed-out icon |
| Director photos | `public/directors/` (900 px wide JPGs; originals in `assets/directors-originals/`) |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Tab icon / phone home-screen icon / share card | `public/favicon.png`, `public/apple-touch-icon.png`, `public/og-image.jpg` |

Each page section is one file in `src/sections/`, in page order.

## 5. Hosting options (pick one)

### A. Netlify — simplest, no Git needed
1. Run `npm run build`.
2. Go to **app.netlify.com/drop** and drag the `dist` folder onto the page. You get a live URL in seconds.
3. Under **Domain management**, add your domain and follow the DNS instructions. HTTPS is automatic.

To update the site later: rebuild and drag `dist` in again (on the site's **Deploys** tab).
If the code is on GitHub, you can instead connect the repository: build command `npm run build`, publish directory `dist` — every push then redeploys automatically.

### B. Vercel — best if the code lives on GitHub
1. Push this project to a GitHub repository.
2. On **vercel.com → Add New → Project**, import the repository. Vercel detects Vite (build `npm run build`, output `dist`).
3. Add `VITE_SITE_URL` under **Settings → Environment Variables**, then deploy.
4. Under **Settings → Domains**, add your domain and update DNS as shown. HTTPS is automatic.

Every push to the main branch redeploys the site.

### C. Your own server or shared hosting (cPanel, Hostinger, GoDaddy…)
1. Run `npm run build`.
2. Upload **the contents of** `dist/` (not the folder itself) to the web root — usually `public_html/`.
3. Make sure HTTPS is on (most hosts offer free Let's Encrypt certificates in the control panel).

`dist/` already contains an Apache `.htaccess` (from `public/.htaccess`) that forces HTTPS, sets caching and compression — upload it too (it's a hidden file; in cPanel File Manager turn on *Settings → Show Hidden Files*).

On **Nginx**, use this inside the site's `server { … }` block instead:
```nginx
root /var/www/paperboat/dist;
index index.html;
gzip on;
gzip_types text/css application/javascript image/svg+xml;
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location = /index.html { add_header Cache-Control "no-cache"; }
```

The site is a single page, so no URL rewrite rules are needed.

## 5½. Replacing the current site on paperboatstudios.co

Today (checked 3 Dec 2026): the site is on Apache shared hosting, DNS is managed at **BigRock**, and email (contact@paperboatstudios.co) runs on **Microsoft 365**. The website and the email are separate — **do not change the domain's DNS or MX records**; only files in the hosting change, so email keeps working.

1. **Back up the old site.** In the hosting control panel (cPanel → File Manager), select everything in `public_html/`, *Compress* it to a .zip and *Download* it. Keep it — it's your one-click way back.
2. **Test on a subdomain first.** cPanel → *Domains/Subdomains* → create `new.paperboatstudios.co` (it gets its own folder). Upload the contents of `dist/` there, add `new.paperboatstudios.co` to every Vimeo video's allowed domains, and check the site on desktop and phone.
3. **Switch.** In `public_html/`, move the old files into a folder such as `old-site/` (or delete them once the backup is safe), then upload the contents of `dist/` — including `.htaccess`.
4. **Check** https://paperboatstudios.co and https://www.paperboatstudios.co, then run the go-live checklist below. Browsers may show the old site for a few minutes; a hard refresh (Ctrl+F5) clears it.

To roll back: empty `public_html/` and restore the backup .zip.

## 6. Vimeo settings so the videos play on the live site

The site never hosts video itself — every film plays from Vimeo. If a video shows "Because of its privacy settings, this video cannot be played here", it is a Vimeo setting, not the website.

For **each** of the 20 videos, in Vimeo → the video → **Settings → Privacy**:

1. **Who can watch** — *Unlisted* (or *Public*) both work. Unlisted links contain a privacy hash (`vimeo.com/123456789/abcdef1234`); keep the **full link** in `src/data/works.js`, or the video won't play.
2. **Where can this be embedded?** — either *Anywhere*, or *Specific domains* and add:
   - your live domain, both forms: `your-domain.com` and `www.your-domain.com`
   - any preview addresses you use (e.g. `your-site.netlify.app` or `your-site.vercel.app`)
   - `localhost` — so it keeps working while you develop
3. Thumbnails and durations on the cards come from Vimeo too (oEmbed); they follow the same embed setting, so a video blocked on a domain also shows no thumbnail there (the card shows a coloured placeholder instead).

**Hero background reel (#01):** the silent, looping, controls-free background uses Vimeo's *background* mode, which requires a **paid Vimeo plan**. Without it the hero simply keeps its poster image and animated watercolour background — nothing breaks. Restricting embeds to specific domains is also a paid-plan feature; on the free plan choose *Anywhere*.

## 7. Go-live checklist

- [ ] `VITE_SITE_URL` set in `.env` (now `https://paperboatstudios.co`) and the site rebuilt
- [ ] Vimeo: every video's embed setting allows the live domain (section 6)
- [ ] Open the live site: the hero reel plays, and three random cards play with sound
- [ ] Contact form: "Send on WhatsApp" opens WhatsApp to +91 82912 44233 with the brief filled in; "Send by Email" opens a mail to contact@paperboatstudios.co
- [ ] Paste the live URL into a WhatsApp chat — the Paperboat preview card appears
- [ ] Check on a phone, in both light and dark mode

## 8. Project rules

`CLAUDE.md` holds the design and coding rules (fonts, colours, video rules, folder structure); `docs/BRIEF.md` holds the original brief and quality bar; `reference/original.html` is the approved design reference.
