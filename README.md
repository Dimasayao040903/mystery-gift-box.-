# Something Special for Him

A cinematic, responsive digital gift built with HTML, CSS, vanilla JavaScript, and inline SVG. No backend, database, build tools, or dependencies are required.

## Personalize the surprise

Open `script.js` and edit the clearly labeled `GIFT_CONFIG` object near the top:

- `recipientName`, `senderName`, and `welcomeMessage`
- `flowerMessage` and `letter`
- `playlistMessage` and `playlist` (each song has `title`, `artist`, optional `cover`, and optional `audio`)
- `photographs` (three entries with `src` and `caption`)
- `reasons` (ten short reasons)
- `finalMessage`
- `backgroundMusic`

### Add photos and music

1. Put your photos in `assets/images/`, for example `assets/images/our-day.jpg`.
2. Set a photo's `src` to that relative path and change its caption. Leave `src` empty to use a built-in decorative fallback. A missing photo also falls back gracefully.
3. If you have music, place it in `assets/music/`, for example `assets/music/our-song.mp3`.
4. Set `backgroundMusic` or a playlist song's `audio` to the corresponding relative path. For example, use `"assets/music/our-song.mp3"`.
5. Add an optional song cover with its `cover` path. Without an audio file, the playlist displays a clear preview fallback; without background music, the music button explains how to enable it.

The site uses Poppins and Playfair Display from Google Fonts when online; system font fallbacks are used when offline. Illustrations are CSS and inline SVG, so no image download is required.

## Run with VS Code Live Server

1. Open this project folder in VS Code.
2. If needed, install the **Live Server** extension from the Extensions panel.
3. Open `index.html`.
4. Select **Go Live** in the bottom status bar (or right-click `index.html` and choose **Open with Live Server**).
5. Open the local browser URL. Select **Unwrap your surprise**, then open the first five gifts in any order. The final surprise unlocks after all five have been opened.

You can open `index.html` directly in a modern browser too; Live Server is recommended for consistent local asset paths.

## Publish a link with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root. Keep `index.html`, `style.css`, `script.js`, and `assets/` together.
2. On GitHub, open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your branch (usually `main`) and `/ (root)`, then save.
4. Wait for the deployment. GitHub displays the public website URL in Pages settings.
5. Open the URL to check it, then send that single link to him.

## Publish with Vercel

1. Push this folder to a GitHub repository.
2. Sign in to Vercel and select **Add New → Project**.
3. Import your repository. No framework preset, build command, or output directory configuration is needed for this static site.
4. Select **Deploy** and wait for Vercel to provide the public URL.
5. Open the link to verify the experience, then share it with him.

## Accessibility and controls

- The gift box and all controls work with keyboard and touch, with visible focus indicators and dialog keyboard support.
- Reduced-motion preferences are respected.
- Sound effects and background music only play after a user action.
- The gift counter updates as surprises open. **Start over** and the final reveal's replay button reset the experience.
