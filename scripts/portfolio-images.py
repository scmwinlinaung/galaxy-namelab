"""Make the small WebP copies the site shows of the pictures in public/portfolio.

Run after adding or changing a picture there (needs: pip install pillow):
    python scripts/portfolio-images.py
"""
from pathlib import Path

from PIL import Image

SOURCE = Path(__file__).resolve().parent.parent / "public" / "portfolio"
TARGET = SOURCE / "web"
MAX_SIZE = 640  # shown at up to 256px wide; enough for sharp phone screens

TARGET.mkdir(exist_ok=True)
for picture in sorted(SOURCE.iterdir()):
    if picture.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    image = Image.open(picture)
    image.thumbnail((MAX_SIZE, MAX_SIZE), Image.LANCZOS)
    image.save(TARGET / f"{picture.stem}.webp", quality=82, method=6)
print(f"portfolio-images: {len(list(TARGET.glob('*.webp')))} files in {TARGET}")
