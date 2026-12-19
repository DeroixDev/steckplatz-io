"""Zeichnet die Wortmarke STECKPLATZ und das Zeichen aus Mittellinien.

Schreibt src/components/Brand/paths.ts und app/icon.svg.
Braucht shapely: pip install shapely
"""

from pathlib import Path

from shapely.affinity import affine_transform
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parent.parent
WORD = "STECKPLATZ"
GAP = 12
KERN = {"TE": 9, "LA": 9, "AT": 8, "KP": 13}


def letters(weight=25):
    """Versalhöhe 100, Strichstärke `weight`, gefaste statt runder Ecken."""
    h = weight / 2
    lo, hi, mid, c = h, 100 - h, 50, 15

    def letter(width, *lines):
        strokes = [
            LineString(line).buffer(
                h, cap_style="flat", join_style="mitre", mitre_limit=12
            )
            for line in lines
        ]
        return unary_union(strokes).intersection(box(0, 0, width, 100)), width

    s, p, a = 84 - h, 82 - h, 86 - h
    return {
        "S": letter(84, [(82, lo), (lo + c, lo), (lo, lo + c), (lo, mid - c + 1), (lo + c, mid), (s - c, mid), (s, mid + c - 1), (s, hi - c), (s - c, hi), (1, hi)]),
        "T": letter(82, [(0, lo), (82, lo)], [(41, lo), (41, 100)]),
        "E": letter(78, [(78, lo), (h, lo), (h, hi), (78, hi)], [(h, mid), (70, mid)]),
        "C": letter(80, [(80, lo), (lo + c, lo), (lo, lo + c), (lo, hi - c), (lo + c, hi), (80, hi)]),
        "K": letter(88, [(h, 0), (h, 100)], [(96, -22), (28, mid), (96, 122)], [(h, mid), (36, mid)]),
        "P": letter(82, [(h, 100), (h, lo), (p - c, lo), (p, lo + c), (p, 63 - c), (p - c, 63), (h, 63)]),
        "L": letter(72, [(h, 0), (h, hi), (72, hi)]),
        "A": letter(86, [(h, 100), (h, lo + c), (h + c, lo), (a - c, lo), (a, lo + c), (a, 100)], [(h, 66), (a, 66)]),
        "Z": letter(82, [(0, lo), (82 - h - 4, lo), (h + 4, hi), (82, hi)]),
    }


def path(shape, dx=0.0):
    def num(value):
        return f"{value:.1f}".rstrip("0").rstrip(".")

    out = ""
    for part in [shape] if isinstance(shape, Polygon) else shape.geoms:
        for ring in (part.exterior, *part.interiors):
            points = [f"{num(x + dx)} {num(y)}" for x, y in list(ring.coords)[:-1]]
            out += "M" + "L".join(points) + "Z"
    return out


def main():
    glyphs = letters()
    x, parts = 0.0, []
    for i, char in enumerate(WORD):
        shape, width = glyphs[char]
        parts.append(path(shape, x))
        x += width + KERN.get(WORD[i : i + 2], GAP)
    width = round(x - GAP)

    # Das S sitzt im 64er-Raster so, dass es auch bei 16 Pixeln scharf bleibt
    shape, w = letters(29)["S"]
    k = 0.36
    sign = path(affine_transform(shape, [k, 0, 0, k, 32 - w * k / 2, 8]))

    (ROOT / "src/components/Brand/paths.ts").write_text(
        "// Erzeugt von scripts/marke.py, nicht von Hand ändern\n"
        f"export const WORDMARK_WIDTH = {width}\n"
        f'export const WORDMARK_STECK = "{"".join(parts[:5])}"\n'
        f'export const WORDMARK_PLATZ = "{"".join(parts[5:])}"\n'
        "/** Zeichen im 64er-Raster: Modul, Kontakte mit Kerbe, S */\n"
        'export const MARK_BODY = "M0 12L12 0H52L64 12V52H0Z"\n'
        'export const MARK_CONTACTS = "M0 52H24V64H0ZM32 52H64V64H32Z"\n'
        f'export const MARK_S = "{sign}"\n'
    )
    (ROOT / "app/icon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        '<path d="M0 12L12 0H52L64 12V52H0Z" fill="#0f6c64"/>'
        '<path d="M0 52H24V64H0ZM32 52H64V64H32Z" fill="#e76e23"/>'
        f'<path d="{sign}" fill="#fff"/></svg>\n'
    )


if __name__ == "__main__":
    main()
