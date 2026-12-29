# WeaveWAM Project Page

Standalone static academic project page built from the current **WeaveWAM** technical report (`index.html`, `styles.css`, `script.js`, bundled fonts, retina paper figures, and Stage 1 egocentric foresight + PRoPE ablation videos). Zero build step required — ready for GitHub Pages, Cloudflare Pages, or Netlify.

## Local Preview

```bash
cd project-page
python3 -m http.server 8000
# Open http://localhost:8000
```

## Updating Links & Dropping In Rollout Videos

1. **Paper / arXiv PDF URL**: Update `href="#overview"` on `<a class="pill-btn" id="paper-link">` in `index.html` once the arXiv or PDF URL is ready (or place `WeaveWAM.pdf` inside `project-page/assets/` and point `href="assets/WeaveWAM.pdf"`).
2. **Real-World / RoboTwin / RoboDojo MP4 Rollouts**: Drop H.264 `.mp4` files into `assets/videos/rollouts/` and fill in the matching paths inside `DROP_IN_VIDEOS` at the top of `script.js`:
   - `real_cube_stacking` — Tianji Marvin Ordered Cube Stacking video (replaces the 5-frame interactive filmstrip automatically)
   - `real_desk_organization` — Tianji Marvin Desk Organization video (replaces the 15-frame interactive filmstrip automatically)
   - `robotwin_demo_1`, `robotwin_demo_2` — RoboTwin 2.0 rollout videos
   - `robodojo_demo_1`, `robodojo_demo_2` — RoboDojo rollout videos

## Deploying to GitHub Pages (Without Polluting Overleaf `main`)

### Option A: Separate `WeaveWAM.github.io` / `weavewam-website` Repo (Recommended)
```bash
cd project-page
git init
git add .
git commit -m "Initial WeaveWAM project page"
git branch -M main
git remote add origin https://github.com/<your-org-or-user>/<repo-name>.git
git push -u origin main
```
Then enable **Settings -> Pages -> Deploy from a branch (`main` / `/root`)**.

### Option B: Publish to an Orphan `gh-pages` Branch
```bash
git subtree push --prefix project-page origin gh-pages
```
(Requires committing or pushing from a dedicated branch rather than Overleaf's `main`.)
