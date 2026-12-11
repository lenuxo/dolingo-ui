"""Build the Chinese display font from the upstream Simplified Chinese Heavy TTF."""

import argparse
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="ResourceHanRoundedCN-Heavy.ttf from v0.990")
args = parser.parse_args()

preview = Path(__file__).resolve().parents[2]
# Match the unicode-range in preview/style.css and leave Latin to the site font.
cjk = re.compile(r"[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]")
characters = set()
for directory in (preview, preview.parent / "src"):
    for path in directory.rglob("*.ts*"):
        if path.suffix in {".ts", ".tsx"}:
            characters.update(cjk.findall(path.read_text(encoding="utf-8")))

with TTFont(args.source, recalcTimestamp=False) as font:
    names = {
        1: "Dolingo CJK Heavy",
        3: "Dolingo CJK Heavy 0.990",
        4: "Dolingo CJK Heavy",
        6: "DolingoCJK-Heavy",
        16: "Dolingo CJK",
    }
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())

    options = subset.Options()
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.name_legacy = True
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(sorted(characters)))
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(Path(__file__).with_name("dolingo-cjk-heavy.woff2"))
