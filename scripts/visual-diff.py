"""Compare two folders of full-page screenshots and report how much of each page changed.

Usage: python3 -I scripts/visual-diff.py <before-dir> <after-dir> [<diff-out-dir>]
Writes a red-highlighted diff image per page to <diff-out-dir> when given. Needs Pillow.
"""
import sys
from pathlib import Path
from PIL import Image, ImageChops

before, after = Path(sys.argv[1]), Path(sys.argv[2])
out = Path(sys.argv[3]) if len(sys.argv) > 3 else None
if out:
    out.mkdir(parents=True, exist_ok=True)

for a in sorted(before.glob("*.png")):
    b = after / a.name
    if not b.exists():
        print(f"{a.name:40} missing in after")
        continue
    ia, ib = Image.open(a).convert("RGB"), Image.open(b).convert("RGB")
    note = "" if ia.size == ib.size else f"  SIZE {ia.size} -> {ib.size}"
    w, h = min(ia.width, ib.width), min(ia.height, ib.height)
    diff = ImageChops.difference(ia.crop((0, 0, w, h)), ib.crop((0, 0, w, h))).convert("L")
    mask = diff.point(lambda v: 255 if v > 24 else 0)
    changed = sum(1 for v in mask.getdata() if v)
    bbox = mask.getbbox()
    print(f"{a.name:40} {100 * changed / (w * h):6.2f}% changed  rows {bbox[1] if bbox else '-'}..{bbox[3] if bbox else '-'}{note}")
    if out and bbox:
        red = Image.new("RGB", (w, h), (255, 0, 0))
        Image.composite(red, ib.crop((0, 0, w, h)), mask).save(out / a.name)
