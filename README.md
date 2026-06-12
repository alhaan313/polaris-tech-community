# Polaris Tech Community — Website

Static, multi-page site for **Polaris Tech Community, Vaniyambadi**.
No build step, no dependencies — HTML, CSS, and vanilla JS. GitHub Pages-ready.

Style: **"Curved Editorial"** — black/white split sheet, architectural spiral, red accent.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Home page (hero, about, programs, roadmap, join) |
| `blog.html` | Blog listing (featured + post cards) |
| `post-*.html` | Individual blog posts |
| `styles.css` | All shared styles |
| `app.js` | Scroll-reveal, footer year, waitlist handler |

## Preview locally
Open `index.html` in a browser, or run a local server from this folder:
```
python -m http.server 8000
```
Then visit http://localhost:8000 . (Fonts load from Google Fonts — keep internet on.)

## Deploy to GitHub Pages
1. Create a repo, e.g. `polaris-vaniyambadi`.
2. Put the contents of this folder at the **repo root** (so `index.html` is top-level).
3. Push to GitHub.
4. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / root → Save.
5. Live at `https://<username>.github.io/<repo>/` in a minute or two.

For a custom domain (e.g. `polarisvbd.org`): Settings → Pages → Custom domain.

## ✍️ How to add a new blog post
1. **Duplicate** any `post-*.html` (e.g. `post-launch.html`) and rename it,
   e.g. `post-demo-day.html`.
2. Edit the `<title>`, the `<h1>`, the `tag`, the `meta` (category / read time),
   and the body text inside `.prose`.
3. Open `blog.html` and add a card linking to your new file — copy an existing
   `<a class="post-card" href="...">` block and update its text + `href`.
4. Save. That's it — no build needed.

> Writing body content: use `<p>` for paragraphs, `<h2>`/`<h3>` for headings,
> `<ul><li>` for lists, `<blockquote>` for pull-quotes, `<a href>` for links.

### Optional upgrade: Markdown blogging with Jekyll
GitHub Pages can build Jekyll automatically, letting you write posts in Markdown
(`_posts/2025-06-13-title.md`) instead of HTML. More setup up front, easier posting
after. Ask to convert when you're posting often.

## Wire up the waitlist (when ready)
The email form currently saves to the browser's localStorage as a placeholder.
To collect real emails, point it at a free backend:
- **Formspree** (`formspree.io`) — set the form `action` to your endpoint, or
- A **Google Form** linked to a Sheet, or
- **Google Apps Script** web-app endpoint.

Replace the `Polaris.join` handler in `app.js` with a `fetch()` to that endpoint.

## Customize
- **Colors / theme:** `:root` variables at the top of `styles.css`.
- **Logo:** the `✦` glyph is a placeholder — swap for an SVG once the brand mark exists.
- **Content:** copy lives directly in the HTML files.
