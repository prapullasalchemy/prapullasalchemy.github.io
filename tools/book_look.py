"""Turn the trial "book cover" look on or off across the site.

    python3 tools/book_look.py on    # add the css/book.css link to each page
    python3 tools/book_look.py off   # remove it: the site goes back to the previous look

Only the <link> line changes. Lessons, worksheets and other content are untouched.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index.html", "myp.html", "ibdp.html", "igcse.html", "ap.html", "slides.html"]
LINK = '<link rel="stylesheet" href="css/book.css"><!-- trial look: tools/book_look.py off removes it -->'

def main(mode):
    for name in PAGES:
        p = ROOT / name
        s = p.read_text()
        has = LINK in s
        if mode == "on" and not has:
            s = s.replace("</head>", LINK + "\n</head>", 1)
        elif mode == "off" and has:
            s = s.replace(LINK + "\n", "").replace(LINK, "")
        p.write_text(s)
        print(name, "book look", "on" if LINK in s else "off")

if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in ("on", "off"):
        sys.exit(__doc__)
    main(sys.argv[1])
