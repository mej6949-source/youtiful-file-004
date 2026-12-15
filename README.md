# FILE 004 — YOUTIFUL
*The Casablanca Files · a digital letter, set to music.*

Plain HTML/CSS/JS. No build step, no frameworks. Everything you edit is at the top of `script.js`.

## Files
`index.html` (structure + scenery layers) · `style.css` (look; palette is in `:root`) · `script.js` (settings + logic)
`assets/` (clouds, hills, meadows, butterflies — all included, all referenced with relative paths, so they work on GitHub Pages)
`tools/make_assets.py` (optional: regenerates the images in `assets/`; you never need to run it)

## The look
A pastel storybook sky. Each screen has its own atmosphere: dawn haze (intro), lavender afternoon with the meadow rising (letter), bright sky-blue with a frosted player (music), and a pink-gold sunset with a glowing heart (final). To tweak colours, edit the `:root` variables and the `.k-intro / .k-letter / .k-player / .k-final` gradients in `style.css`.
Keep the `assets/` folder next to `index.html` when uploading.

## 1. Add your authorised music
In `script.js`, section **★ 1. AUDIO SOURCE ★**. Choose one:
- **Audio file you have the rights to use:** put it in an `audio/` folder and set `const AUDIO_SRC = "audio/youtiful.mp3";`
- **YouTube:** set `const YOUTUBE_ID = "RrFn_KJn7Rk";` (the part after `v=`). The site uses YouTube's official IFrame Player API and reads its real playback time. The video frame is shown small above the player, as YouTube requires its player to stay visible. Note: some videos disable embedding; if it won't play, try another upload that allows embedding.

Leave both empty and the site runs in **preview mode**: silent, with a simulated timeline (`PREVIEW_DURATION`, seconds) so you can check every screen and message. A notice tells the viewer it's a preview.

Set `PREVIEW_DURATION` to the song's real length if you want to test timings in preview mode.

## 2. Edit messages and timestamps
Section **★ 3. MESSAGES ★** in `script.js`:
```js
{ timestamp: 5, heading: "THE WAY I SEE YOU", message: "Your words here." }
```
`timestamp` is seconds (1:05 → `65`). Keep them in ascending order. A message stays until the next one starts. Seeking forward or back always shows the right one. Add or delete rows freely. Only one message shows at a time.

## 3. FILE 005 link
Section **★ 2 ★**: `const FILE_005_URL = "PASTE_FILE_005_LINK_HERE";`
Paste your Google Drive share link (set to "Anyone with the link can view"). Until then, the button shows a friendly "still being prepared" note.

## 4. Edit the other text
Intro, letter and final-screen wording are in `index.html`. Sign-off and labels too.

## 5. Deploy on GitHub Pages
1. Create a GitHub repo (private repos need a paid plan for Pages; public is fine, the page has `noindex`).
2. Upload everything in this folder (plus `audio/` if used) to the repo root.
3. Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)` → Save.
4. After a minute your site is at `https://YOURNAME.github.io/REPO/`.

## Tips
- Test on Android Chrome. Audio starts only after tapping **PLAY FILE 004**, which browsers require.
- Ending the song (or dragging to the end) fades into the final letter; "listen again" replays.
- Animations are reduced automatically for people who enable "reduce motion".
