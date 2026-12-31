# Prapulla's Alchemy website

Free chemistry resources for MYP Years 4 & 5, IB Diploma, IGCSE and AP Chemistry.

A static site with no build step. `index.html` is a light landing page (hero, course cards, videos, teacher, FAQ). Each course has its own page: `myp.html`, `ibdp.html`, `igcse.html`, `ap.html`. All pages share `css/site.css` and `js/site.js`. Images are in `img/`, view-only slide images in `decks/<deck-id>/` shown by `slides.html` (deck list in the `DECKS` object there). Served by GitHub Pages.

- View-only worksheets and mark schemes: page images in `worksheets/<sheet-id>/`, listed in `worksheets.js`, shown by `worksheets.html` (not on the homepage, which only links to it). Never add the PDFs. Do not write on the pages that slides or worksheets are view-only or cannot be downloaded (owner, 25 Dec 2026).
- Course topics, practice questions, playlists, FAQs and links live in `js/site.js` (`courses`, `practice`, `RES`, `HOME`, `playlists`, `faqs`, `LINKS`). Keep new content off the landing page: put it on the course page.
- After adding slide or worksheet images, run `python3 tools/make_web_images.py` to make the small thumbnails and phone-size pages that keep the pages fast.
- YouTube and contact links go in the `LINKS` object at the top of that script.

Prapulla's Alchemy is not endorsed by the International Baccalaureate Organization, Cambridge University Press & Assessment or the College Board.
- Trial "book cover" look (Dec 31): `css/book.css`, linked from each page. `python3 tools/book_look.py off` turns it off (back to the previous look), `on` turns it back on. Content is not affected.
