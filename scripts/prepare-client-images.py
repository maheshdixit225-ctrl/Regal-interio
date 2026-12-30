# Prepares the pictures the client sent on 30 December 2026. Usage: python scripts/prepare-client-images.py SOURCES
# They are only about 736 px wide, so they are never enlarged. Brand marks on props are covered with the surface beside them.
import sys
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1], "public/images"
# name: (file, crop in pixels, [(mark to cover, distance to the clean surface copied over it)])
jobs = {
    "client-kitchen-olive": ("2.png", (0, 0, 736, 1308), [((484, 496, 506, 507), (0, 13)), ((484, 667, 510, 679), (0, -12))]),
    "client-kitchen-charcoal": ("3.png", (0, 0, 735, 720), []),
    "client-wardrobe-smoked-glass": ("4.png", (0, 0, 736, 1104), []),
    "client-wardrobe-end-shelves": ("5.png", (0, 0, 736, 589), []),
    "client-wardrobe-full-height": ("6.png", (3, 0, 708, 893), []),
    "client-wardrobe-gloss": ("7.png", (0, 0, 734, 1300), [((100, 521, 126, 546), (-25, 0))]),
    "client-living-room": ("9.png", (0, 0, 736, 920), []),
}
for name, (file, crop, marks) in jobs.items():
    im = Image.open(f"{src}/{file}").convert("RGB")
    for (l, t, r, b), (dx, dy) in marks:
        mask = Image.new("L", im.size, 0)
        ImageDraw.Draw(mask).rectangle((l, t, r, b), fill=255)
        moved = Image.new("RGB", im.size)
        moved.paste(im, (-dx, -dy))
        im = Image.composite(moved, im, mask.filter(ImageFilter.GaussianBlur(1.2)))
    im = im.crop(crop)
    im.save(f"{out}/{name}.jpg", quality=92, optimize=True, progressive=True, subsampling=0)
    print(name, *im.size)
