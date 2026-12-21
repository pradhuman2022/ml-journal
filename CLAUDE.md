# CLAUDE.md

Guidance for Claude Code sessions working in this repo.

Start with @instructions.md: setup, commands, where things live, and how to add content to the site.

## Hand-written pages

`notes/optimizer-playground.html` and `notes/relu-boundary-lab.html` are
hand-authored interactive pages with no source notebook. Quarto copies them
into `docs/notes/` because they are listed under `resources:` in `_quarto.yml`.

Edit the copies in `notes/`, never the ones in `docs/`, and keep them in that
list: every build deletes whatever is in `docs/` and writes it again, so a page
that is not listed disappears from the site.
