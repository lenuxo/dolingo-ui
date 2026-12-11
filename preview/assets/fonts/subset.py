"""Build the Chinese display font from the upstream Noto Sans SC variable TTF."""

import argparse
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="NotoSansSC[wght].ttf from Google Fonts")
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
    instantiateVariableFont(font, {"wght": 900}, inplace=True, updateFontNames=True)
    names = {
        1: "Dolingo CJK Black",
        3: f"{font['head'].fontRevision:.3f};DolingoCJK-Black",
        4: "Dolingo CJK Black",
        6: "DolingoCJK-Black",
        16: "Dolingo CJK",
        25: "DolingoCJK",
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
    font.save(Path(__file__).with_name("dolingo-cjk-black.woff2"))
