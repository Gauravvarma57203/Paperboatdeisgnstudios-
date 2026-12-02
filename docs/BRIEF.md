# Paperboat Design Studios — Website Brief

> **Update 2 Dec 2026:** the visual design now follows `reference/original.html` (see CLAUDE.md → "Design source"). Where this brief's look differs (Apple single-font typography, centred section headers, big hero headline, white light theme, awards as cards), the HTML wins, with these changes: Bebas Neue + Inter fonts, no hero headline (only the "MUMBAI • 2D/3D ANIMATION • LIVE ACTION • GENERATIVE AI" eyebrow + lead), an always-visible navbar, and directors ordered Soumitra → Aashish → Mayank. This brief still governs content, Vimeo handling and the quality bar.

## 1. Goal
A flagship, production-grade portfolio site for Paperboat Design Studios Pvt. Ltd., Mumbai — an established, award-winning studio (2D/3D animation, feature films, live-action TVCs, generative AI). It must feel premium, calm and precise, like apple.com: big confident type, generous whitespace, centred and symmetric layouts, smooth but restrained motion. Videos are the hero of the site and must play from Vimeo.

## 2. Brand
- Logo: watercolour cerulean origami paper boat + two terracotta goldfish + thin geometric wordmark "PAPERBOAT / DESIGN STUDIOS PVT LTD" (see `assets/paperboat-logo.png`). Recreate the emblem as an inline SVG (notched sail + hull split in two pieces; small fish).
- Colours
  - Blue `#1BA1D2`, deep blue `#0077A8`, blue glow `rgba(27,161,210,.25)` — primary buttons, links, active states
  - Orange `#C84B28`, light orange `#E0633E` — laurels, "Spec Work" badges, highlights
- Dark theme: background `#000`, alt background `#0D0D0F`, cards `#161617` / `#1C1C1E`, text `#F5F5F7`, secondary text `#A1A1A6`, tertiary `#6E6E73`, hairlines `rgba(255,255,255,.1)`
- Light theme: background `#FFF`, alt background `#F5F5F7`, cards `#F5F5F7` / `#FFF`, text `#1D1D1F`, secondary `#6E6E73`, tertiary `#86868B`, hairlines `rgba(0,0,0,.1)`, link colour `#0077A8`
- Sections alternate background / alt background so the page has rhythm.

## 3. Typography (Apple system)
One family. SF Pro on Apple devices via the system stack, Inter elsewhere.

| Role | Size | Line height | Weight | Letter-spacing |
|---|---|---|---|---|
| Hero headline (UPPERCASE) | clamp(40px, 6.2vw, 92px) | 1.05 | 700 | −0.012em |
| Section title | clamp(40px, 5vw, 64px) | 1.083 | 600 | −0.015em |
| Sub-title | clamp(28px, 3vw, 40px) | 1.1 | 600 | −0.009em |
| Card title | 21px | 1.19 | 600 | +0.011em |
| Lead paragraph | clamp(19px, 1.6vw, 24px) | 1.33 | 400 | +0.009em |
| Body | 17px | 1.47 | 400 | −0.022em |
| Small | 14px | 1.43 | 400 | −0.016em |
| Eyebrow (UPPERCASE) | 12px | 1.33 | 600 | +0.12em, blue |
| Caption | 12px | 1.33 | 400 | −0.01em |

## 4. Spacing & layout
- 8-point scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px → tokens `--s-1` … `--s-10`
- Section padding: clamp(96px, 11vw, 160px) top and bottom
- Container 1200px; text column 820px; gutter clamp(20px, 4vw, 40px); grid gap clamp(16px, 2vw, 24px)
- Radii: 12 / 18 / 28px, pills 980px
- Every section header: centred eyebrow → title → lead, max 820px wide, 64px below it
- Card grids: equal columns, equal heights; an incomplete last row is centred
- Motion: Apple easing `cubic-bezier(.28,.11,.32,1)`; reveal on scroll = fade + 32px rise

## 5. Global UI
- **Navbar**: fixed to the top and always visible (never hides on scroll). 52px tall, frosted glass (`backdrop-filter: saturate(180%) blur(20px)`). 3-column grid so links sit exactly centred: logo left · links centre (Spotlight, Work 20, Who We Are, Directors, Capabilities, Awards — 13px) · right: theme toggle + blue pill **Contact Us** button. Active section link highlighted. Thin blue→orange scroll-progress line under the bar. Under 1080px: links collapse into a burger with a full-screen drop-down menu (big 28px links); Contact Us stays visible.
- **Theme toggle**: sun ↔ moon morph; switching uses a circular reveal (View Transitions API) from the button; choice saved in localStorage; no flash on load.
- **Back-to-top** button bottom-right with a progress ring, appears after scrolling.
- **Video player (modal)**: full-screen dark theatre. Mounts the Vimeo iframe only when opened, `autoplay=1`. Shows #index, category, client (or Spec Work badge), title, description; Previous / Next buttons; "Up next" title; counter "04 / 17"; progress bar; "Open on Vimeo" link. Esc closes, ← → navigate, swipe on mobile, focus trapped, page scroll locked. Blurred thumbnail + spinner while loading.

## 6. Page sections (in this order)
1. **Hero (#01)** — full-screen, always dark. Background: video #01 playing muted, looping, no controls (`background=1&autoplay=1&loop=1&muted=1`) behind a dark vignette; fade it in only once it actually starts playing (use `@vimeo/player` events); show the reel's thumbnail + slow watercolour gradient blobs until then. Pause it when off-screen or when the modal is open. Centred content:
   - Eyebrow: `MUMBAI · 2D/3D ANIMATION · LIVE ACTION · GENERATIVE AI`
   - Headline (uppercase, words rise in one by one): **WE LOVE DOING DIFFERENT THINGS, AND DOING THINGS DIFFERENTLY.** — "DIFFERENT THINGS," in blue, "DIFFERENTLY." in orange
   - Lead: "From Venice-acclaimed hand-painted cinema to AI-driven brand worlds — 15+ years of visual storytelling by Paperboat Design Studios."
   - Buttons: **▶ Watch the Showreel** (opens #01 with sound in the modal) · **Explore 20 Works** (scrolls to Work)
   - Meta row: EST. 2011 | 250+ ARTISTS | 2× ANN STUDIO OF THE YEAR
2. **Client marquee** — "Trusted by broadcasters & brands", infinite scroll, pauses on hover: Disney India, Ogilvy, ZEE, Discovery Kids, Nickelodeon, Sony, Cadbury, Nestlé, Reebok, Tata Motors, Volkswagen, Himalaya Wellness, Nissan, Star Health.
3. **Who We Are** — title "A paper boat set adrift in 2011. Now a fleet." Two centred paragraphs: founded 2011 in Mumbai by three visionary storytellers; today a 250+ artist powerhouse, acquired by Singapore's Vistas Media Capital in 2021, where hand-crafted artistry meets generative AI. Four equal metric tiles with count-up numbers: **15+ Years** (Legacy of storytelling) · **250+ Artists** (2D, 3D, VFX & AI specialists) · **134 days** (Record delivery — 52 episodes of Bandbudh Aur Budbak; show 52 small ticks filling in) · **2× Studio of the Year** (ANN Awards 2021 & 2022).
4. **Manifesto band** — two huge UPPERCASE outline lines sliding in opposite directions on scroll: "DIFFERENT THINGS, DONE DIFFERENTLY ✦" and "HAND-PAINTED ✦ AI-NATIVE ✦".
5. **Spotlight (#02, #03)** — title "Cinema, painted by hand." Two equal large cards: Vimeo thumbnail, orange laurel badge (#02 FICCI BAF · Best Animated Feature; #03 Venice Critics' Week · Official Selection), centred title, tag, description, "Watch the trailer/film" button.
6. **Work / Archive (#04–#20)** — title "The Archive." Centred segmented filter with sliding indicator and counts: All (17), Animation (4), Brand Commercials (4), AI Films (3), AI Product Concepts (4), Showreels (2). 3-column card grid (2 on tablet, 1 on phone, filter becomes a swipeable row on phones). Card: Vimeo thumbnail (lazy, from oEmbed) with duration, #index chip, "Spec Work" orange badge on #15–#18, play button; below: category eyebrow + client, title, 2-line description, "Watch film ›". Clicking plays in the modal with the current filtered list as the playlist. Footnote: spec work was not commissioned by the brands shown.
7. **Capabilities** — title "Four disciplines. One harbour." Four equal centred cards (icon, number, title, line, 3-item list, "Start a brief ›" which pre-selects the project type in the contact form and scrolls there):
   - 01 2D, 3D & Animated Series — Original IPs · Episodic television · Character design
   - 02 Feature Films & Live-Action TVCs — Theatrical cinema · Brand commercials · Hybrid films
   - 03 Paperboat Generative AI Lab (animated gradient border, "AI Lab" badge) — AI feature films · Rapid pre-vis · Stylised AI product films
   - 04 Brand Design, Titles & Publishing — Show packaging · Book illustration · Interactive media
8. **Directors** — title "The three who folded the first boat." Three equal centred cards with monogram portraits (watercolour blobs + big initials; support a `photo` field later):
   - **Aashish Mall** — Co-Founder & Director. Visionary filmmaker & producer; directed *Shatak*, billed as India's first AI feature film.
   - **Soumitra Ranade** — Co-Founder & Creative Director. Acclaimed filmmaker, writer and visual storyteller guiding the studio's narrative and artistic soul.
   - **Mayank Patel** — Co-Founder & Director. Animation veteran & production architect scaling high-volume global series and brand campaigns.
9. **Awards** — title "Laurels, earned frame by frame." Four equal centred cards with laurels: ANN Awards · Studio of the Year (2021 & 2022) · Venice Film Festival · International Film Critics' Week (Bombay Rose) · FICCI BAF · Best Animated Feature (Goopi Gawaiyaa Bagha Bajaiyaa) · ANN Awards · Best Animated Brand Film (Perk Disclaimers).
10. **Contact Us** — title "Got a story? Let's set it afloat." Centred brief builder card: (1) project type — 4 equal tiles: TV Commercial, Animated Series / IP, AI Film / Product Concept, Feature Film; (2) name*, brand, email (optional), brief* with floating labels and inline validation; (3) live message preview + **Send on WhatsApp** (`https://wa.me/918291244233?text=…`) and **Send by Email** (`mailto:contact@paperboatstudios.co?subject=…&body=…`). Below: three equal info cards — Mumbai HQ (501/502, 5th Floor, Crescent Royale, Off New Link Road, Veera Desai Road, Andheri West, Mumbai 400053, with Google Maps link) · Branch Studio (Mira Road East, Mumbai) · Direct lines (contact@paperboatstudios.co, +91 82912 44233, WhatsApp).
11. **Footer** — Apple-style small print: logo + one-line blurb, Explore links, Contact, Studios; giant outline "PAPERBOAT" wordmark that fills blue on hover with goldfish swimming across; © year Paperboat Design Studios Pvt. Ltd.

## 7. Vimeo technical notes
- Parse both `vimeo.com/ID` and `vimeo.com/ID/HASH` (unlisted) plus `player.vimeo.com/video/ID?h=HASH`. Strip `?share=copy…` tracking params.
- Embed: `https://player.vimeo.com/video/ID?h=HASH&title=0&byline=0&portrait=0&dnt=1&color=1BA1D2&autoplay=1&playsinline=1`
- Thumbnails + duration: `https://vimeo.com/api/oembed.json?url=<clean page url>&width=1280` → `thumbnail_url`, `duration`. Fetch only when a card is near the viewport; cache in sessionStorage. Show a gradient + big index number as fallback.
- If a video refuses to play, it is a Vimeo privacy setting (embedding must be allowed on the site's domain and `localhost`). The `background=1` hero mode needs Vimeo Plus or higher; without it the hero keeps the poster + blobs.

## 8. Quality bar
- Lighthouse-friendly: lazy thumbnails, no iframes until needed, no layout shift.
- Accessible: real buttons, visible focus rings, alt/aria labels, modal focus trap, reduced-motion support, colour contrast AA.
- Responsive at 375, 768, 1024, 1440px with no horizontal scroll.
- `npm run build` passes with zero errors and zero console errors in the browser (apart from blocked third-party requests).

## 9. All 20 videos (running order)

| # | Title | Section | Client | Vimeo link |
|---|---|---|---|---|
| 01 | Paperboat AI Showreel | Opening | Paperboat Design Studios | https://vimeo.com/1198779989/9dcc3fcb24 |
| 02 | The World of Goopi and Bagha | Opening | Feature Film | https://vimeo.com/95361198/b28949dc4b |
| 03 | Bombay Rose – Trailer | Opening | Feature Film | https://vimeo.com/1189394274/34d2471efc |
| 04 | Bandbudh aur Budbak 2.0 | Animation | ZeeQ · Original IP | https://vimeo.com/1243166001/73682c7a5e |
| 05 | A&O for ZEE | Animation | ZEE Network | https://vimeo.com/1216596892/d9c383ed7c |
| 06 | Fukrey Boyz | Animation | Discovery Kids | https://vimeo.com/1001975560/5ee417b459 |
| 07 | Reebok Parkour | Animation | Reebok | https://vimeo.com/391953015/2762519537 |
| 08 | Himalaya Ayurvedic Oil | Brand Commercials | Himalaya Wellness | https://vimeo.com/1224639747/82eda02912 |
| 09 | Nissan | Brand Commercials | Nissan Motors | https://vimeo.com/445789298/17a0d7eb72 |
| 10 | Star Health | Brand Commercials | Star Health Insurance | https://vimeo.com/1220103064/e80ac8b5fa |
| 11 | JKMAXX | Brand Commercials | JK Maxx Paints | https://vimeo.com/1231019149/956bf4ee1e |
| 12 | Shatak | AI Films | Feature Production | https://vimeo.com/1168720736 |
| 13 | SHOONYA_WG_AI Concept | AI Films | Paperboat AI Lab | https://vimeo.com/1215374408/f40c73ad0f |
| 14 | नायिका – The Heroine | AI Films | Paperboat AI Lab | https://vimeo.com/1220724509/957a3f8c55 |
| 15 | Kuku Headphones – AI Concept *(Spec Work)* | AI Product Concepts | Spec Work | https://vimeo.com/1238705643/f44bb7faf6 |
| 16 | Rotring Pen – AI Concept *(Spec Work)* | AI Product Concepts | Spec Work | https://vimeo.com/1238743602/d20f1a1c1a |
| 17 | VOVO Ultra Soft Cabinet Hinge – AI Concept *(Spec Work)* | AI Product Concepts | Spec Work | https://vimeo.com/1238765761/fe537d5236 |
| 18 | Vaseline – AI Concept *(Spec Work)* | AI Product Concepts | Spec Work | https://vimeo.com/1233894102/9b14b29339 |
| 19 | Paperboat AI Showreel 02 | Showreels | Paperboat Design Studios | https://vimeo.com/918259579/e279212ba0 |
| 20 | Paperboat Showreel 03 | Showreels | Paperboat Design Studios | https://vimeo.com/1179890675/59ae20d09b |

### Descriptions

**01 — Paperboat AI Showreel.** A fast-paced short edit of Paperboat Design Studios' AI showreel, made from quick cuts of the studio's best AI-generated visuals. It's a short, punchy introduction to the studio's AI creative work.

**02 — The World of Goopi and Bagha.** An animated musical fantasy about two would-be musicians whose magical gifts take them on an extraordinary journey. It's a vibrant story of music, friendship and imagination for audiences of all ages.

**03 — Bombay Rose – Trailer.** The trailer for the animated feature Bombay Rose, a hand-painted, poetic portrait of love and life on the streets of Mumbai. Rich colours and lyrical visuals bring the city's dreams, struggles and romance to life.

**04 — Bandbudh aur Budbak 2.0.** A fresh new season of the much-loved animated comedy about two mischievous school friends whose bright ideas always end in chaos. Full of colourful characters, school-life fun and laugh-out-loud misadventures.

**05 — A&O for ZEE.** A children's animation project made for ZEE, with colourful characters and fun adventure. It shows the studio's strength in character animation and storytelling for young audiences.

**06 — Fukrey Boyz.** An energetic animated teaser that introduces the Fukrey Boyzzz and their crazy, fun-filled world. Bold colours, quirky humour and lively character animation set the tone for the adventures ahead.

**07 — Reebok Parkour.** An animated advertisement for Reebok footwear, full of fast, freestyle parkour action across the city. Dynamic illustrated animation shows the grip, flexibility and performance of the shoes in motion.

**08 — Himalaya Ayurvedic Oil.** A recent advertisement for Himalaya Ayurveda Secrets Hair Growth Oil, which the brand says is inspired by Aditya Paaka Vidhi and promises new hair growth in 8 weeks. It joins the product’s Ayurvedic heritage with a fresh, modern beauty look.

**09 — Nissan.** A sleek car commercial for Nissan with close-up design details, dynamic camera moves and a premium cinematic look. It captures the car's bold styling and powerful road presence in every frame.

**10 — Star Health.** An advertisement for Star Health Insurance on why protecting your family's health and future matters. Relatable stories and polished visuals carry its message of care, trust and financial security.

**11 — JKMAXX.** An AI-powered advertisement for JKMAXX Paints, turning colour into a rich visual story. Calm, inviting scenes show how the right paint transforms a space and the feeling of home.

**12 — Shatak.** The trailer for Shatak: Sangh Ke 100 Varsh, a film that revisits the 100-year history of the Rashtriya Swayamsevak Sangh (RSS). Narrated by Ajay Devgn, this AI-driven feature uses large-scale generated visuals to retell a century of history.

**13 — SHOONYA_WG_AI Concept.** An AI-generated sci-fi short set in a futuristic city that has reached zero crime. Huge cityscapes and imaginative world-building explore what a technology-driven utopia might look like.

**14 — नायिका – The Heroine.** A young woman refuses to stay inside the limits her society sets for girls. In spite of every barrier, she steps out, grows and claims her freedom — a moving tribute to women’s empowerment.

**15 — Kuku Headphones – AI Concept.** A striking concept film for wireless headphones, with bold lighting and dramatic product reveals. It captures the headphones' style, comfort and immersive sound through high-impact visuals.

**16 — Rotring Pen – AI Concept.** An AI-generated product concept that celebrates precision engineering and the craft of fine writing. Macro shots and a clean, minimal look highlight the pen's sharp detail and design.

**17 — VOVO Ultra Soft Cabinet Hinge – AI Concept.** An AI-generated product film showing the smooth, silent soft-close action of a premium cabinet hinge. Sleek close-ups and a dark, modern style highlight its engineering, durability and refined finish.

**18 — Vaseline – AI Concept.** An AI-created concept film showing the nourishing, protective care of a skincare product. Warm, relatable visuals show everyday moments where healthy, comfortable skin makes a difference.

**19 — Paperboat AI Showreel 02.** A showcase of the studio's AI-driven creative work, from cinematic worlds to product films and experimental visuals. It shows how the studio combines artistic vision with the latest AI tools.

**20 — Paperboat Showreel 03.** A collection of the studio's earlier work in one reel, covering animation, commercials and film projects. A quick look at the studio's journey, range and storytelling over the years.

