"""
Rebuild the Agatha display face into an OTS-safe web font.

The source `Fonts/agatha-serif-font/agatha.otf` is Fontself Maker output whose
CFF/DSIG tables are rejected by Chrome's OpenType Sanitizer (headings then fall
back to a serif). This converts the CFF outlines to TrueType (glyf) via cu2qu,
drops DSIG, and writes a WOFF2 - the most OTS-lenient format.

Usage:
    python3 -m pip install fonttools brotli cu2qu
    python3 scripts/build-agatha-font.py
"""

from fontTools.ttLib import TTFont, newTable
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen

SRC = "Fonts/agatha-serif-font/agatha.otf"
OUT = "src/app/fonts/agata.woff2"


def main() -> None:
    font = TTFont(SRC)
    if "DSIG" in font:
        del font["DSIG"]

    order = font.getGlyphOrder()
    glyph_set = font.getGlyphSet()
    glyf = newTable("glyf")
    glyf.glyphOrder = order
    glyf.glyphs = {}
    for name in order:
        pen = TTGlyphPen(glyph_set)
        glyph_set[name].draw(Cu2QuPen(pen, max_err=1.0, reverse_direction=True))
        glyf[name] = pen.glyph()
    font["glyf"] = glyf
    font["loca"] = newTable("loca")

    max_points = max_contours = 0
    for glyph in glyf.glyphs.values():
        if getattr(glyph, "numberOfContours", 0) > 0 and hasattr(glyph, "coordinates"):
            max_points = max(max_points, len(glyph.coordinates))
            max_contours = max(max_contours, glyph.numberOfContours)

    maxp = font["maxp"]
    maxp.tableVersion = 0x00010000
    maxp.numGlyphs = len(order)
    maxp.maxPoints, maxp.maxContours = max_points, max_contours
    maxp.maxCompositePoints = maxp.maxCompositeContours = 0
    maxp.maxZones = 1
    maxp.maxTwilightPoints = maxp.maxStorage = maxp.maxFunctionDefs = 0
    maxp.maxInstructionDefs = maxp.maxStackElements = maxp.maxSizeOfInstructions = 0
    maxp.maxComponentElements = maxp.maxComponentDepth = 0

    font["head"].indexToLocFormat = 0
    post = font["post"]
    post.formatType = 2.0
    post.extraNames = []
    post.mapping = {}
    for tag in ("CFF ", "VORG"):
        if tag in font:
            del font[tag]

    font.flavor = "woff2"
    font.save(OUT)
    print(f"Wrote {OUT} ({len(order)} glyphs, glyf outlines).")


if __name__ == "__main__":
    main()
