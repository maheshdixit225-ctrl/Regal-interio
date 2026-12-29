# Crops and sizes source pictures for public/images. Usage: python scripts/prepare-images.py SOURCES
# SOURCES holds the originals named in the list below; credits are in content/image-credits.js.
import sys
from PIL import Image, ImageEnhance, ImageOps

src, out = sys.argv[1], "public/images"
# name: (file, crop as left, top, right, bottom shares, longest side, brightness, colour)
jobs = {
    "kitchen-sage-island": ("src/c0035.jpg", (0, 0.03, 1, 0.97), 2600, 1.0, 1.08),
    "kitchen-white-marble": ("src/c0042.jpg", (0, 0, 1, 1), 2200, 1.0, 1.0),
    "kitchen-classic": ("src/c0061.jpg", (0, 0, 1, 1), 2000, 1.05, 1.0),
    "kitchen-open": ("src/c0086.jpg", (0, 0, 0.93, 1), 2200, 1.03, 1.03),
    "kitchen-teal": ("src/c0040.jpg", (0, 0.05, 0.97, 1), 2200, 1.03, 1.0),
    "kitchen-lit-counter": ("src/c0101.jpg", (0, 0, 1, 1), 2000, 1.08, 1.0),
    "kitchen-coffee-niche": ("src/c0122.jpg", (0, 0, 1, 1), 2000, 1.05, 1.0),
    "living-room-garden": ("src/c0141.jpg", (0, 0, 1, 1), 2600, 1.04, 0.95),
    "study-teal": ("src/c0143.jpg", (0, 0, 1, 1), 2200, 1.03, 1.0),
    "dining-teal-chairs": ("src/w0018.jpg", (0.2, 0, 1, 1), 2200, 1.0, 1.0),
    "bathroom-twin-vanity": ("src/w0126.jpg", (0, 0, 1, 1), 2200, 1.0, 1.0),
    "wardrobe-sliding": ("out/sliding.png", (0, 0, 1, 1), 1800, 1.03, 1.0),
    "wardrobe-hinged": ("out/hinged.png", (0, 0, 1, 1), 1800, 1.05, 1.0),
    "wardrobe-glass": ("out/glazed.png", (0, 0, 1, 1), 1800, 1.02, 1.0),
    "wardrobe-walk-in": ("out/walkin.png", (0, 0, 1, 1), 1800, 1.0, 1.0),
    "wardrobe-dresser": ("out/slab.png", (0, 0, 1, 1), 1800, 1.03, 0.92),
    "wardrobe-walk-in-wide": ("out/walkin-wide.png", (0, 0, 1, 1), 2400, 1.0, 1.0),
    "bedroom-walnut": ("out/bedroom.png", (0, 0, 1, 1), 2400, 1.0, 1.0),
    "foyer-walnut": ("out/foyer.png", (0, 0, 1, 1), 1800, 1.0, 1.0),
    "pooja-jaali": ("out/pooja.png", (0, 0, 1, 1), 1800, 1.05, 0.95),
    "children-room": ("out/children.png", (0, 0, 1, 1), 1800, 1.03, 1.0),
}
for name, (file, (l, t, r, b), size, light, colour) in jobs.items():
    im = ImageOps.exif_transpose(Image.open(f"{src}/{file}")).convert("RGB")
    w, h = im.size
    im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im.thumbnail((size, size), Image.LANCZOS)
    im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(light)).enhance(colour)
    im.save(f"{out}/{name}.jpg", quality=86, optimize=True, progressive=True, subsampling=0)
    print(name, *im.size)
