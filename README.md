# RAÉ by Zhiwaling

Static website built with Next.js and Tailwind CSS.

## Commands

| Command          | What it does                                       |
| ---------------- | -------------------------------------------------- |
| `npm run dev`    | Start the site at http://localhost:3000            |
| `npm run build`  | Write the finished site to `out/`                  |
| `npm run images` | Resize photos (also runs before `dev` and `build`) |
| `npm run lint`   | Check the code                                     |

To publish, upload the contents of `out/` to any static host. No Node.js server
is needed. To check it locally first, run `npx serve out`.

## Deployment

Pushing to GitHub publishes the site through `.github/workflows/deploy.yml`:

| Branch    | Site                          |
| --------- | ----------------------------- |
| `master`  | Live, at the site root        |
| `develop` | Development, at `/develop/` |

Both are stored on the `gh-pages` branch, which is generated; do not edit it.
One-time setup: in the GitHub repo, open Settings → Pages and choose "Deploy
from a branch", `gh-pages`, `/ (root)`. After adding a custom domain, run the
workflow again for both branches so that paths are rebuilt for it.

## Making changes

`master` and `develop` cannot be pushed to directly; a Husky hook, installed by
`npm install`, stops it.

1. Branch from `develop`: `git switch -c feature/<name> origin/develop --no-track`
2. Push it: `git push -u origin feature/<name>`
3. Open a pull request into `develop` and check the result at `/develop/`
4. To go live, open a pull request from `develop` into `master`

## Folders

```
src/
  app/          Home page, layout and theme colours (globals.css)
    stay/       One folder per page; the folder name is the URL (/stay)
  components/
    layout/     Header, footer, logo
    ui/         Reusable parts: carousel, progress bar
  lib/          Links, fonts, image settings
  assets/       Original photos and font files
public/
  icons/        Logo and icons
  images/       Generated from src/assets/images, not committed
scripts/        Photo resizing and publishing
```

Each page keeps its own code in its `page.tsx`. Only parts that several pages
share go in `components/`. Parts that need browser state, such as
`season-panels.tsx`, sit in their own file next to the page that uses them.

## Adding a photo

Put a `.jpg` in `src/assets/images/home/`, run `npm run images`, and use it as
`/images/home/<name>.jpg` in `next/image`.
