# Muhammad Huzafa · 3D portfolio

Live at **https://kelo-ai.github.io**. Step into a 3D room, sit at the computer and use **huzafaOS** to explore my experience, projects and skills.

## Run locally

```bash
npm ci --ignore-scripts
npm run dev      # dev server with hot reload
npm run build    # production build into public/
```

The desktop on the monitor is a single file, `static/os/index.html`. Its content (about, experience, projects, skills) is the data at the top of its script. Open `/os/` on its own to use it without the 3D room.

Pushing to `main` builds the site and deploys it to GitHub Pages.

## Credits

The 3D room, camera, shaders, models and sounds are adapted from Henry Heffernan's
[portfolio-website](https://github.com/henryjeff/portfolio-website), used under the MIT License
(see `LICENSE.md`). huzafaOS, the desktop on the monitor, was written for this site.
