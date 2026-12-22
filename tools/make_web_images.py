"""Make the small web images the site needs, after adding new page or slide images.

    python3 tools/make_web_images.py

worksheets/<id>/NN.webp -> NN-m.webp (900 px wide) and thumb.webp (480x300 card)
decks/<id>/NN.webp      -> tNN.webp (320x180 thumbnail strip)
Existing files are skipped.
"""
import glob, os
from PIL import Image

for d in sorted(glob.glob('worksheets/*/')):
    pages = sorted(glob.glob(d + '[0-9][0-9].webp'))
    for f in pages:
        out = f[:-5] + '-m.webp'
        if not os.path.exists(out):
            im = Image.open(f).convert('RGB')
            im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS).save(out, quality=78)
    if pages and not os.path.exists(d + 'thumb.webp'):
        im = Image.open(pages[0]).convert('RGB')
        h = round(im.height * 480 / im.width)
        im.resize((480, h), Image.LANCZOS).crop((0, 0, 480, 300)).save(d + 'thumb.webp', quality=75)

for d in sorted(glob.glob('decks/*/')):
    for f in sorted(glob.glob(d + '[0-9][0-9].webp')):
        out = os.path.join(d, 't' + os.path.basename(f))
        if not os.path.exists(out):
            Image.open(f).convert('RGB').resize((320, 180), Image.LANCZOS).save(out, quality=70)
print('done')
