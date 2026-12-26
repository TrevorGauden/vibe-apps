# Little Things

A tiny-app gallery hosted with GitHub Pages. Each app is a self-contained static site; no build tools or framework required.

## Add an app

1. Make a folder under `apps/` (for example, `apps/my-app/`) and put its `index.html` plus any assets there.
2. Add an entry to `data/apps.json`:

   ```json
   {
     "name": "My App",
     "description": "A short sentence about what it does.",
     "category": "Creative",
     "icon": "✳",
     "color": "#e4dfff",
     "path": "./apps/my-app/",
     "date": "NEW"
   }
   ```

3. Commit and push to `main`. GitHub Actions publishes the gallery and app together.

Apps can use relative asset paths within their own folder. The `path` in the catalog should point to the app folder and end in `/`.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the repository on every push to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The first deployment will then publish the site at `https://trevorgauden.github.io/vibe-apps/`.
