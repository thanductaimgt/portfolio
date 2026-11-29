# Fashion Designer Portfolio

A minimal, editorial portfolio site for a fashion designer. It uses a full-screen slideshow layout (one look at a time), inspired by Cargo's *Basic Slideshow* templates. It is plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Pages

| Page | File | What it shows |
|------|------|---------------|
| Work | `index.html` | Slideshow of collections: arrow keys, click left/right half, swipe or buttons |
| About | `about.html` | Portrait, bio and timeline |
| Contact | `contact.html` | Email, Instagram and location |

Deep links work: `index.html#fw25/3` opens the third look of the FW25 collection.

## Make it yours

Everything editable lives in **`js/data.js`**:

- `site`: your name, tagline, email, Instagram and location.
- `collections`: each has a `title`, a `name` and a list of `looks` (`src`, `alt`, `caption`, `detail`).
- `about`: portrait, intro text, paragraphs and timeline.

To use your own photos:

1. Copy them into `assets/images/` (portrait orientation, 4:5 or 2:3, around 1600px on the long edge, JPG/WebP).
2. Point each look's `src` at the file, for example `assets/images/ss26-01.jpg`.
3. Delete the placeholder `.svg` files you no longer use.

To restyle the site, change the CSS variables at the top of `css/style.css`: colours, fonts and spacing. Fonts load from Google Fonts and fall back to Georgia and system sans-serif if they can't be reached.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

You can also open `index.html` directly in a browser.

## Deploy on GitLab Pages

`.gitlab-ci.yml` publishes the site on every push to the default branch. It copies the static files into `public/`.

1. Merge into `main`.
2. Open **Deploy → Pages** in the GitLab project to find the site URL.
3. If Pages is not enabled on your instance, ask your GitLab admin.

All paths in the site are relative, so it works under a sub-path such as `https://<namespace>.pages.<host>/portfolio/`.
