"""Builds the fonts used for the PDF CV and share images from the Sofia Sans web fonts (SIL Open Font License).
Sofia Sans uses Bulgarian letterforms by default, so nothing else is needed for them.
Run: uv run --with fonttools --with brotli scripts/fonts.py <folder with the woff2 files>"""
import os
import sys
from fontTools.merge import Merger
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

src, out = sys.argv[1], "assets/fonts"
for name, family, weight in [("body-400", "SofiaSans", 400), ("body-700", "SofiaSans", 700), ("poster-900", "SofiaSansExtraCondensed", 900)]:
    parts = []
    for part in ["latin", "cyrillic"]:
        f = TTFont(f"{src}/{family}-{part}.woff2"); axes = {a.axisTag: a.defaultValue for a in f["fvar"].axes}; axes["wght"] = weight
        f = instantiateVariableFont(f, axes); f.flavor = None
        for t in ["GSUB", "STAT", "GDEF"]:
            if t in f: del f[t]
        p = f"{out}/{name}-{part}.ttf"; f.save(p); parts.append(p)
    m = Merger().merge(parts); m.save(f"{out}/{name}.ttf")
    [os.remove(p) for p in parts]
f = TTFont(f"{out}/poster-900.ttf"); gs = f.getGlyphSet(); pen = SVGPathPen(gs); n = f.getBestCmap()[ord("B")]; gs[n].draw(pen); b = f["glyf"][n]
print("B", b.xMin, b.yMin, b.xMax, b.yMax, pen.getCommands())
