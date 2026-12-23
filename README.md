# 🎄 3D Interactive Christmas Snow Globe

A shareable 3D WebGL Christmas Snow Globe starring all **8 friends** as collectible 3D action figures, each wearing a different knitted Christmas sweater, complete with shake-to-snow physics, famous Christmas music, and interactive friend cards.

## Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Customize Names, Messages & Base Plaque
Edit [src/data/friends.js](src/data/friends.js):
- Update `GROUP_CONFIG.plaqueTitle`, `plaqueSubtitle`, and the group toast message.
- Replace `Friend 1` through `Friend 8` with your friends' real first names, holiday roles, and personalized verdicts!

## Famous Christmas Music
- Built-in **On/Off** toggle plays 4 classic holiday tunes (*Jingle Bells*, *We Wish You a Merry Christmas*, *Deck the Halls*, *Silent Night*).
- Click the **⏭️** button to skip to the next classic, or click **📂** to play any personal `.mp3` holiday song right in the browser.

## Share a Link via WhatsApp (Free in 60 Seconds)
1. Run `npm run build` to create the static `dist/` folder.
2. Drag and drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop) (or deploy via Vercel / GitHub Pages).
3. Copy the HTTPS link and paste it straight into your friends' WhatsApp group! (HTTPS also enables real physical phone-shake on iPhone and Android.)
