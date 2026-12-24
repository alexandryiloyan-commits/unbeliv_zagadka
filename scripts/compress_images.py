from PIL import Image
from pathlib import Path

src_dir = Path("/home/z/my-project/public/images")
total_before = total_after = 0
for png in sorted(src_dir.glob("*.png")):
    jpg = png.with_suffix(".jpg")
    im = Image.open(png).convert("RGB")
    if im.width > 1280:
        h = round(im.height * 1280 / im.width)
        im = im.resize((1280, h), Image.LANCZOS)
    im.save(jpg, "JPEG", quality=85, optimize=True, progressive=True)
    total_before += png.stat().st_size
    total_after += jpg.stat().st_size
    png.unlink()
    print(f"{jpg.name}: {im.size}")
print(f"before={total_before/1e6:.1f}MB after={total_after/1e6:.1f}MB")
