"""Importér nye artsbilleder (fx genereret med Nano Banana) til appen.

Brug:  python3 tools/import_billeder.py <mappe-med-billeder> [--credit "tekst"]

Filnavne genkendes på artens id (gedde.png), danske navn (Gedde.png, Bækørred.jpg)
eller nummer fra docs/billedliste.md (01.png, "01 Gedde.png"). Billederne skaleres til
højst 1200 px bredde, gemmes som img/fish/<id>.webp, og js/illustrations.js opdateres.
"""
import argparse, json, re, subprocess, sys, unicodedata
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "img" / "fish"
ILL = ROOT / "js" / "illustrations.js"


def norm(s):
    s = s.lower().replace("æ", "ae").replace("ø", "oe").replace("å", "aa")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]", "", s)


def load_species():
    js = "import('./js/species.js').then(m=>console.log(JSON.stringify(m.SPECIES.map(s=>({id:s.id,name:s.name})))))"
    out = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def load_ill():
    txt = ILL.read_text()
    return json.loads(txt[txt.index("{"): txt.rindex("}") + 1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--credit", default="Illustration genereret med Nano Banana til FiskeDEX")
    a = ap.parse_args()

    species = load_species()
    keys = {}
    for i, s in enumerate(species, 1):
        for k in {norm(s["id"]), norm(s["name"]), f"{i:02d}", str(i), norm(f"{i:02d}{s['name']}"), norm(f"{i:02d}{s['id']}")}:
            keys[k] = s["id"]
    # Alternative stavemåder (oe/o, aa/a)
    for k, v in list(keys.items()):
        keys.setdefault(k.replace("oe", "o").replace("aa", "a").replace("ae", "a"), v)

    ill = load_ill()
    done, unknown = [], []
    files = sorted(p for p in Path(a.folder).iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    for p in files:
        stem = norm(p.stem)
        sid = keys.get(stem) or keys.get(stem.replace("oe", "o").replace("aa", "a").replace("ae", "a"))
        if not sid:
            m = re.match(r"^(\d{1,2})", p.stem.strip())
            sid = keys.get(f"{int(m.group(1)):02d}") if m else None
        if not sid:
            unknown.append(p.name)
            continue
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
        im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(OUT / f"{sid}.webp", "WEBP", quality=82, method=6)
        ill[sid] = {"file": f"{sid}.webp", "credit": a.credit, "source": ""}
        done.append(sid)

    header = ILL.read_text().split("export const ILLUSTRATIONS")[0]
    ILL.write_text(header + "export const ILLUSTRATIONS = " + json.dumps(ill, ensure_ascii=False, indent=1) + ";\n")
    missing = [s["name"] for s in species if s["id"] not in done]
    print(f"Importeret: {len(done)} billeder")
    if unknown:
        print("Ukendte filnavne (ikke importeret):", ", ".join(unknown))
    print(f"Ikke med i denne import ({len(missing)} – de beholder deres nuværende billede):", ", ".join(missing) or "ingen")


if __name__ == "__main__":
    sys.exit(main())
