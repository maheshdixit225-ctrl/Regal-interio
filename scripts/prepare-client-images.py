# Prepares the pictures the client sent on 30 and 31 December 2026. Usage: python scripts/prepare-client-images.py SOURCES
# They are only 513 to 1080 px wide, so they are never enlarged. Brand marks on props are covered with the surface beside them.
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageStat

src, out = sys.argv[1], "public/images"
# name: (file, crop in pixels, [(mark to cover, distance to the clean surface copied over it, or None for one flat colour)])
jobs = {
    "client-kitchen-olive": ("2.png", (0, 0, 736, 1308), [((484, 496, 506, 507), (0, 13)), ((484, 667, 510, 679), (0, -12))]),
    "client-kitchen-charcoal": ("3.png", (0, 0, 735, 720), []),
    "client-wardrobe-smoked-glass": ("4.png", (0, 0, 736, 1104), []),
    "client-wardrobe-end-shelves": ("5.png", (0, 0, 736, 589), []),
    "client-wardrobe-full-height": ("6.png", (3, 0, 708, 893), []),
    "client-wardrobe-gloss": ("7.png", (0, 0, 734, 1300), [((100, 521, 126, 546), (-25, 0))]),
    "client-living-room": ("9.png", (0, 0, 736, 920), []),
    "client-bedroom-green": ("10.png", (0, 6, 513, 636), []),  # leaves out the heart button of the app it was saved from
    "client-bedroom-taupe": ("11.png", (0, 0, 736, 736), []),
    "client-foyer-door": ("13.png", (0, 0, 736, 1308), []),
    "client-foyer-cream": ("14.png", (0, 0, 736, 794), []),
    "client-dining-square-lamp": ("15.png", (0, 0, 736, 1104), []),
    "client-dining-globe-lamp": ("16.png", (0, 0, 736, 1104), []),
    "client-walk-in-island": ("21.png", (0, 0, 1080, 934), []),
    "client-walk-in-mirror": ("22.png", (0, 0, 1080, 936), []),
    "client-pooja-room": ("25.png", (0, 0, 736, 1104), []),
    "client-kitchen-glossy": ("26.png", (12, 0, 1068, 1036), []),  # these two had a white frame
    "client-kitchen-two-colours": ("28.png", (10, 0, 1066, 1001), []),
    "client-kitchen-classic": ("27.png", (0, 0, 736, 1104), []),
    "client-studio": ("30.png", (0, 0, 1080, 1070), []),
    "client-vanity": ("17.png", (0, 0, 736, 736), [((103, 345, 118, 354), None), ((142, 333, 160, 341), None)]),
    "client-children-balloons": ("18.png", (0, 0, 736, 736), []),
    "client-children-twin": ("19.png", (0, 0, 735, 1105), []),
    "client-study-green": ("20.png", (0, 0, 736, 1104), [((175, 628, 194, 636), None)]),
}
for name, (file, crop, marks) in jobs.items():
    im = Image.open(f"{src}/{file}").convert("RGB")
    for (l, t, r, b), shift in marks:
        mask = Image.new("L", im.size, 0)
        ImageDraw.Draw(mask).rectangle((l, t, r, b), fill=255)
        if shift:
            cover = Image.new("RGB", im.size)
            cover.paste(im, (-shift[0], -shift[1]))
        else:
            cover = Image.new("RGB", im.size, tuple(ImageStat.Stat(im.crop((l, t, r, b))).median))
        im = Image.composite(cover, im, mask.filter(ImageFilter.GaussianBlur(1.2 if shift else 0.8)))
    im = im.crop(crop)
    im.save(f"{out}/{name}.jpg", quality=92, optimize=True, progressive=True, subsampling=0)
    print(name, *im.size)
