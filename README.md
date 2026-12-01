# Maroush website (refined version)

The refined design for maroush.com: the look and layout of the current site, tidied up and made slicker.
Plain HTML, CSS and JavaScript, ready to serve from GitHub Pages or any web host.

Every page sits at the same address as on the live maroush.com, so existing links and search results keep working:
`/about/`, `/restaurants/maroush-at-crockers-folly/`, `/menu/`, `/catering/`, `/contact/` and so on.
Each address is a folder with an `index.html` inside. Links are relative, so the site works at the domain root
and in a GitHub Pages sub-folder alike.

- Styles, scripts, photos, films, fonts and menu PDFs are in `assets/`.
- `sitemap.xml` and `robots.txt` are generated for www.maroush.com.

The pages are generated in the `thewondergroup/maroush` repo and copied here, so make changes there rather than
editing these files by hand:

    python3 build.py            (in a copy of src/, see that repo)
    python3 src/make_refined.py
    python3 src/make_live.py ../maroush2

## Before the domain is switched

The 150 blog photos still load from the live site's own `wp-content/uploads` folder. They work today, but they
disappear when maroush.com stops being the WordPress site. Copy them across to the same paths here first.
The full list is in `content/live_files_to_mirror.txt` in the `thewondergroup/maroush` repo.

### The allergen menu PDF and the QR codes

The QR codes in the restaurants open the allergen menu PDF at this exact address:

    https://www.maroush.com/wp-content/uploads/2026/09/Maroush-Allergen-Calorie-Menu-Sep-26.pdf

The PDF is in this repo at the same path (`wp-content/uploads/2026/09/Maroush-Allergen-Calorie-Menu-Sep-26.pdf`),
an exact copy of the live file, so the codes keep working after the switch. The source copy is in
`content/live_files/` in the `thewondergroup/maroush` repo and the build puts it in place.

The wine list (`wp-content/uploads/2026/02/V2-Wine-List-Feb-2026.pdf`) and the cocktail menu
(`wp-content/uploads/2024/07/Cocktail-menu-October-23-1.pdf`) are kept at their live addresses in the same way.

When the allergen menu changes, replace the file but keep the same name and folders (capital letters included),
so the QR codes never need reprinting.
