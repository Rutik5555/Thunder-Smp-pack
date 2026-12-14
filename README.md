# Thunder SMP Pack — Website

A fablously texture by `not_rutik55` (`16×16`) for Thunder SMP on Luanti / Mineclonia.

## Structure
- `index.html` — Landing page, interactive texture previewer, showcase, and install guide.
- `styles.css` — Dark obsidian & storm-gold styling with crisp `image-rendering: pixelated` texture previews.
- `script.js` — Client-side interactivity (`PACK_CONFIG` controls the `.zip` URL, size label, and filename).
- `assets/previews/` — 15 texture previews from the pack.
- `downloads/Thunder_smp_pack_by_not_rutik55.zip` — Pack archive (`3.35 MB`).

## Updating or Swapping the Pack
1. Replace `downloads/Thunder_smp_pack_by_not_rutik55.zip` with your newest `.zip` file (keeping the filename, or updating `PACK_CONFIG` in `script.js`).
2. Update `sizeLabel` and `sha256Prefix` in `script.js` if the file changes.

## Free Browser Panels to Make This Live
- **Netlify Drop (`https://app.netlify.com/drop`):** Drag the entire `thunder-smp-pack-site` folder directly in your browser to go live immediately, with a free web dashboard.
- **Cloudflare Pages (`https://dash.cloudflare.com`):** Workers & Pages → Create → Pages → **Direct Upload** → upload the `thunder-smp-pack-site` folder in the browser (unlimited static bandwidth on the free plan).
- **GitHub Pages (`https://github.com`):** Upload the files in a repository via browser → Settings → Pages → Deploy from branch `main`.
