# Augsphere website

A static website. No framework, no packages and no server code, so any web host can serve this folder as it is.

## View it on your computer

Double-click `index.html`. To view it the way visitors will, run this in the folder and open http://localhost:8000:

    python3 -m http.server 8000

## Change something

| To change | Edit |
| --- | --- |
| Wording, projects, lessons, kits, email address | `assets/js/content.js` |
| Page layouts | `assets/js/views.js` |
| Colours, sizes, spacing | `assets/css/style.css` |
| Header, footer, page settings | `tools/build.mjs` |
| Images and videos | Replace the file in `assets/` and keep its name |

After editing `content.js`, `views.js` or `build.mjs`, rebuild the pages (needs Node.js):

    node tools/build.mjs

Do not edit the `.html` files directly. The next build overwrites them.

## Publish it

Upload the whole folder, or connect this repository to a host. There is no build command, and the output folder is the repository root.

When the domain is known, set `SITE_URL` at the top of `tools/build.mjs` and rebuild. This adds canonical links, the social share image and `sitemap.xml`.

## Good to know

- The contact and quote forms open a draft in the visitor's email app. Nothing is sent or stored by the website.
- Workshop progress is saved in the visitor's own browser only.
- Fonts are Space Grotesk and Inter, under the Open Font License (`assets/fonts`).
