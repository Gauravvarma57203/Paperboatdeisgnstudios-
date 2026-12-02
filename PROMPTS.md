# Building the Paperboat site with Claude Code — step by step

Work through the phases in order. Each phase = **one prompt → review → test in the browser → commit**.
Don't paste the whole list at once. Small, checked steps are how you get good results from an agent.

---

## Habits to learn (use these in every phase)

| Do this | Why |
|---|---|
| Press **Shift+Tab** until the bottom bar says **plan mode** before a big phase | Claude explores and proposes a plan without editing files. Read the plan, correct it, then switch back and say "go". |
| Type **@** then a file name (e.g. `@docs/BRIEF.md`) | Points Claude at exactly the file you mean. |
| Press **Esc** | Stops Claude mid-task if it's going the wrong way. Then tell it what to change. |
| Type **/clear** between phases | Starts a fresh conversation, so old context doesn't pile up. CLAUDE.md is re-read automatically. |
| Type **/help** | Lists every command. |
| Say **"run the build and fix any errors"** | Claude can run `npm run build` itself and read the errors. Let it. |
| Describe problems precisely | Not "it's broken" but "after clicking a card the modal opens but the video area stays black; console says …". Paste the error text. |
| Commit after every phase | `commit this phase with a clear message` — gives you a safe point to go back to. |

Keep a second terminal tab open running `npm run dev`, and the browser on http://localhost:5173. Vite reloads the page as Claude edits files.

---

## Phase 0 — Orientation (plan mode, no code)

```
Read @CLAUDE.md and @docs/BRIEF.md. Don't write any code yet.
Summarise what we're building in 10 bullet points, list any questions or contradictions you find in the brief,
and propose the file list for the project. Then wait for my go-ahead.
```
✅ Check: the summary matches what you want. Answer its questions.

## Phase 1 — Scaffold + prove it runs

```
Phase 1: scaffold the project in this folder with Vite + React (JavaScript), following the folder structure in CLAUDE.md.
Install @vimeo/player. Add src/styles/tokens.css and base.css with the colours, type scale and spacing from the brief,
dark + light themes, and a placeholder App that shows the hero headline in the right font.
First check my Node version with `node -v` and tell me if it's too old for Vite.
Then run npm install and npm run build, and tell me the exact command to start the dev server.
```
✅ Check: run `npm run dev`, open http://localhost:5173 — you see the headline. **If this step doesn't show a page, stop and fix it before going on.**
Commit.

## Phase 2 — Data + Vimeo helper (the part that makes videos play)

```
Phase 2: create src/data/works.js with all 20 videos from the table in @docs/BRIEF.md (title, category, client, tag,
isSpec, description, url) and src/data/site.js with all other copy from the brief.
Then write src/lib/vimeo.js: parseVimeo(url), getVimeoEmbedUrl(url, options), getVimeoPageUrl(url), getVimeoMeta(url)
(oEmbed thumbnail + duration, cached in sessionStorage). Unlisted links must keep their privacy hash as ?h=.
Write a small Node test script that prints the embed URL for all 20 videos and confirms none fail to parse. Run it.
```
✅ Check: the test prints 20 `player.vimeo.com/video/…` links and each unlisted one has `h=`.
Commit.

## Phase 3 — Navbar, theme toggle, footer

```
Phase 3: build the fixed navbar exactly as described in the brief section 5 (always visible, glass, centred links,
active-section highlight, scroll progress line, theme toggle, blue Contact Us pill, mobile burger menu).
Build the ThemeContext with saved preference and circular view-transition, the footer, and the back-to-top button.
Add empty placeholder sections with the right ids so the nav links scroll correctly.
```
✅ Check: scroll the page — the navbar never disappears. Toggle the theme. Shrink the browser below 1080px and open the menu.
Commit.

## Phase 4 — Video player modal + Work grid

```
Phase 4: build PlayerContext (play(id, playlist), next, prev, close), the VideoModal from the brief, and VideoCard.
Then build the Work section: centred segmented filter with counts and sliding indicator, 3/2/1-column grid with a
centred last row, cards with lazy Vimeo thumbnails and durations, Spec Work badges on #15–#18.
Clicking a card must play that video in the modal, and next/prev must follow the current filter.
```
✅ Check: click 3 different cards — each plays with sound. Try ← → and Esc. Change filter, then open a card and press → .
If a video says it can't be played: that's a Vimeo privacy setting (see brief section 7), not code.
Commit.

## Phase 5 — Hero with background reel

```
Phase 5: build the Hero from the brief: full-screen, always dark, video #01 as a muted looping background using
@vimeo/player (fade in only when it is actually playing; poster + watercolour blobs before that; pause when
off-screen or when the modal is open). Centred uppercase headline with word-by-word reveal and coloured phrases,
lead, the two buttons, the meta row and a scroll cue.
```
✅ Check: the reel plays behind the text; "Watch the Showreel" opens it with sound.
Commit.

## Phase 6 — Remaining sections

```
Phase 6: build the client marquee, Who We Are (with count-up metric tiles and the 52 ticks), the manifesto band,
Spotlight, Capabilities ("Start a brief" pre-selects the contact form type), Directors and Awards,
exactly as in the brief. Use the shared SectionHeader for every section so they all line up.
```
✅ Check: every section header is centred and the same distance from its content. Cards in a row are equal height.
Commit.

## Phase 7 — Contact Us

```
Phase 7: build the Contact section from the brief: project-type tiles, floating-label fields with validation,
live message preview, Send on WhatsApp and Send by Email, and the three info cards.
```
✅ Check: submit empty → errors show. Fill it in → WhatsApp opens with the message pre-filled.
Commit.

## Phase 8 — Polish & QA

```
Phase 8: review the whole site against @docs/BRIEF.md section 8. Check spacing consistency against the 8-point scale,
responsive layout at 375, 768, 1024 and 1440 px, keyboard navigation, reduced motion, and that no iframe loads
until a card is clicked (except the hero). Fix what you find, run the build, and give me a short report.
```
✅ Check: read the report; test on your phone over Wi-Fi with `npm run dev -- --host` (it prints a network URL).
Commit.

## Phase 9 — Ship it

```
Phase 9: write a README with run/build/deploy steps, then explain the simplest ways to host the dist/ folder
(Vercel, Netlify, or our own server) and what I need to do on Vimeo so the videos play on the live domain.
```

---

## When something goes wrong

- **Blank page:** open the browser DevTools (F12) → Console, copy the red error, paste it to Claude: `The page is blank. Console shows: <error>. Fix it.`
- **Claude went off track:** press Esc, then `Undo that last change` (or type `/rewind` if your version has it), and restate what you want more precisely.
- **Conversation got long and confused:** `/clear`, then `Continue Phase N. Here's where we are: …`.
