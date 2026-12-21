"""Runs after every `quarto render` (see post-render in _quarto.yml)."""
import os
import pathlib
import re

out = pathlib.Path(os.environ.get("QUARTO_PROJECT_OUTPUT_DIR", "docs"))

# Published pages must not show folders from the author's machine: /Users/me/work/data.csv becomes data.csv.
# The lookbehind keeps web addresses such as https://site.com/home/page untouched.
home_path = re.compile(r"""(?<![\w.:/-])(?:file://)?/(?:Users|home)/[^\s'"&#<\\]*/([^\s'"&#/<\\]+)""")
assert home_path.sub(r"\1", 'open("/Users/me/work/data.csv")</pre>') == 'open("data.csv")</pre>'
assert home_path.sub(r"\1", 'href="https://site.com/home/page/x"') == 'href="https://site.com/home/page/x"'

for f in [*out.rglob("*.html"), out / "search.json"]:
    text = f.read_text(encoding="utf-8")
    clean = home_path.sub(r"\1", text)
    if clean != text:
        f.write_text(clean, encoding="utf-8")
        print(f"Removed local paths from {f}")

# GitHub Pages: serve the files as they are, without running Jekyll over them.
(out / ".nojekyll").touch()
