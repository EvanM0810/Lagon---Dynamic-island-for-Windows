#!/usr/bin/env python3
"""Copie l'interface réelle de Lagon (ui/) dans docs/demo/ui/ pour la démo du site,
et y branche le faux backend docs/demo/mock.js.

À relancer après chaque modification de ui/ :   python3 scripts/sync-demo.py
"""
import pathlib, shutil, re

root = pathlib.Path(__file__).resolve().parent.parent
src, dst = root / "ui", root / "docs" / "demo" / "ui"
dst.mkdir(parents=True, exist_ok=True)

for name in ["app.js", "style.css", "i18n.js", "i18n-en.js", "icons.js", "iconlib.js", "clockfont.js", "events.js", "events-art.js", "weather.js", "weather-art.js", "widgets.js", "logo.png"]:
    shutil.copyfile(src / name, dst / name)

tag = '<script src="../mock.js"></script>\n  '
for page in ["index.html", "settings.html"]:
    html = (src / page).read_text(encoding="utf-8")
    html, n = re.subn(r'(<script src="i18n-en\.js"></script>)', tag + r"\1", html, count=1)
    assert n == 1, f"{page} : balise i18n-en.js introuvable"
    (dst / page).write_text(html, encoding="utf-8")

print("démo synchronisée :", dst)
