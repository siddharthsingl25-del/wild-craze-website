# Wild Craze

Marketing site for **Wild Craze** — handcrafted lifestyle goods inspired by the wild.

## Run locally

It's a static site. Open `index.html` directly, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html       # Page markup (hero, features, collection, story, testimonials, CTA, footer)
styles.css       # Design tokens + all section styles, fully responsive
script.js        # Mobile nav toggle, footer year, nav shadow on scroll
assets/logo.svg  # Brand logo (placeholder rendition — swap with the official file)
```

## Replacing the logo

Drop the official logo into `assets/logo.svg` (or replace with a PNG and update the references in `index.html`). The site uses it in the nav, hero, story section, and footer.

## Brand palette

| Token       | Color    |
|-------------|----------|
| `--cream`   | `#f4ecdf` |
| `--teal`    | `#6f95a4` |
| `--mustard` | `#d49b3c` |
| `--rose`    | `#b97c75` |
| `--sage`    | `#7b8a5a` |
| `--brown`   | `#3d2a1f` |
