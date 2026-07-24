"""
Build the Agatha display web font.

The native TrueType source (`Fonts/agatha-serif-font/agatha.ttf`) is a clean
glyf-outline font (correct sfnt version, proper cmap/post, no CFF, no DSIG), so
it converts straight to WOFF2 with no table surgery. This replaces the earlier
CFF->glyf conversion of the OTF, which browser sanitizers rejected.

Usage:
    python3 -m pip install fonttools brotli
    python3 scripts/build-agatha-font.py
"""

from fontTools.ttLib import TTFont

SRC = "Fonts/agatha-serif-font/agatha.ttf"
OUT = "src/app/fonts/agata.woff2"


def main() -> None:
    font = TTFont(SRC)
    if "DSIG" in font:
        del font["DSIG"]
    font.flavor = "woff2"
    font.save(OUT)
    print(f"Wrote {OUT} ({font['maxp'].numGlyphs} glyphs, TrueType glyf outlines).")


if __name__ == "__main__":
    main()
