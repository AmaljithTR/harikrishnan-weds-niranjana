# Harikrishnan weds Niranjana

Digital wedding invitation. Live: https://harikrishnan-weds-niranjana.vercel.app/

## Editing
Everything you normally change is in `config.js`: names, parents, address, date and time, event card, map links,
contact person, music, gallery photos and the wishes sheet link.

| What | Where |
|---|---|
| Wording, section layout | `index.html`, `script.js` |
| Colours, spacing | `styles.css` |
| Photos | `images/` (gallery thumbnails are in `images/thumbs/`) |
| Music | `audio/music.mp3` |
| Fonts (bundled, no Google Fonts needed) | `fonts/` |

## Wishes & Blessings (Google Sheet)
1. Create a new Google Sheet.
2. **Extensions > Apps Script**, delete the sample code, paste `apps-script/Code.gs`, save.
3. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Deploy and authorise.
4. Copy the Web app URL (ends in `/exec`) into `wishesEndpoint` in `config.js`, commit and push.

Until `wishesEndpoint` is set, "Send Wishes" opens WhatsApp to the contact number instead.
To hide a wish, type `FALSE` in its `approved` cell. Guests can like wishes; likes are counted in the `likes` column.
