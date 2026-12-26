# Instructions for AI agents

Read this before changing anything in this repository. It covers setup, the commands, where things live, and how to add each kind of content.

## What this repository is

A public learning journal for machine learning. The owner writes small models from scratch in notebooks, runs experiments on them, and publishes the results as a website. The website is linked from the owner's resume, so its readers are recruiters and researchers who give a page a minute or two.

Two things follow from that:

- Every page must be correct and readable by someone who has never seen the repository.
- The site speaks in the owner's first-person voice. Anything you write for it is a draft for the owner to review.

## How the site gets published

1. `quarto render` (or `mlj convert`, which runs it) builds the whole site into `docs/`.
2. `docs/` is committed together with the change that caused it.
3. GitHub Pages serves `docs/` from the `main` branch. A change is live only after it is merged into `main`.

Never edit `docs/` by hand. Every build deletes it and writes it again.

## Setup

1. **Quarto 1.11 or newer.** Check with `quarto --version`. If it is missing, install it from <https://quarto.org/docs/get-started/>. On the owner's laptop it is at `~/.local/bin/quarto`.
2. **The `mlj` helper.** Run `bash scripts/install.sh` once. It links `scripts/mlj` to `/usr/local/bin/mlj`.
3. **Python, for notebooks only.** Notebooks need Jupyter and PyTorch. On the owner's laptop use `/opt/homebrew/bin/python3.12`; plain `python3` has no PyTorch.

Building the site needs no Python. Quarto shows the outputs already saved inside each notebook and does not run the notebooks.

## Commands

| Command | What it does |
|---|---|
| `quarto preview` | Serves the site locally and refreshes the browser as files change. Use this while writing. |
| `quarto render` | Builds the whole site into `docs/`. Use this as the final check. |
| `mlj new "Title"` | Creates `notes/<title>.ipynb` with a title cell. |
| `mlj run [path]` | Opens Jupyter on a notebook or on `notes/`. |
| `mlj data <id>` | Downloads a Kaggle dataset into `notes/data/` (not committed). |
| `mlj convert` | The same as `quarto render`. |

Run `quarto` from the repository root. Render the whole site, not a single file: a single-file render has failed here while `quarto preview` was running.

## Where things live

| Path | What it is |
|---|---|
| `_quarto.yml` | Site settings: the tabs, the theme, which files are built. |
| `styles.scss` | The site's own styling: the dark pixel theme. The palette is at the top. |
| `js/pixel-bg.js`, `_pixel-bg.html` | The moving 3D background and the snippet that loads it on every page. It needs `vendor/three/` (three.js) and the theme needs `fonts/`. All are listed under `resources:` in `_quarto.yml`. |
| `index.qmd` | Home page and About tab in one: the owner's introduction (name, work, skills). Its three cards come from `featured.yml`. |
| `experiments/` | One write-up per `.qmd` file. `index.qmd` is the list page. |
| `blog/` | One blog post per `.qmd` file. `index.qmd` is the list page. |
| `notes/` | The notebooks (`.ipynb`), their pictures, and two hand-written interactive pages (`.html`). |
| `notes.qmd` | The Notebooks tab. Its lists come from `notebooks.yml`, `interactive.yml` and `models.yml`. |
| `resources.qmd` | The Learning resources tab, including the roadmap. |
| `notes/models/` | Trained models saved by the notebooks. Committed. Do not retrain or overwrite them. |
| `scripts/post_render.py` | Runs after every build: removes folder paths of the author's machine from the pages and adds `docs/.nojekyll`. |
| `docs/` | The built site. Generated and committed. Do not edit by hand. |
| `.quarto/` | Quarto's cache. Never commit. |

## How to add content

After any of these, run `quarto render`, open the changed page in `quarto preview`, and put the rebuilt `docs/` in the same commit as the change.

### A notebook

1. Save it in `notes/`, with its outputs (run it first; Quarto will not).
2. Add an entry to `notebooks.yml`. Newest first.

```yaml
- path: notes/lstm-from-scratch.ipynb
  title: "LSTM from scratch"
  description: "One line on what it builds."
  categories: [from scratch, sequence models]
```

Reuse the categories already in `notebooks.yml` where one fits.

### An experiment write-up

Create `experiments/<short-name>.qmd`. It appears in the Experiments tab on its own. Pictures go in `experiments/img/`.

```yaml
---
title: "The question, as a question"
description: "Two sentences: what was tested and what came out."
date: 2026-12-21
categories: [RNN, interpretability]
image: img/a-picture.png
image-alt: "What the picture shows."
---
```

Follow the shape of the existing write-ups: a "What I found" box (`::: {.callout-finding}`) first, then setup, results, and a "Limits" section last.

### A blog post

Create `blog/<short-name>.qmd`. It appears in the Blog tab on its own. Pictures go in `blog/img/`.

```yaml
---
title: "Post title"
description: "One or two sentences shown in the list."
date: 2026-12-21
categories: [learning]
---
```

Add `draft: true` while a post is unfinished. A draft is left out of the list, the search and the built page until that line is removed.

### A trained model on Hugging Face

Add an entry to `models.yml`, with the model page's address as `path`. Take every number from the model card or its `results.json`.

### A paper, tool or course

Add a line to the matching section of `resources.qmd`.

### A card on the home page

Edit `featured.yml`. Keep it to three cards.

### A hand-written interactive page

1. Put the `.html` file in `notes/`.
2. Add its path under `resources:` in `_quarto.yml`.
3. Add an entry to `interactive.yml`, with a screenshot saved in `img/`.

## Rules, and why

- **Leave a blank line after a `---` rule in a notebook's text cell.** Quarto reads `---` followed directly by text as a settings block, and the whole build fails.
- **Do not edit or re-run the owner's notebooks unless asked.** The owner writes the notebook code as part of learning, and the saved outputs are the record of what was run. Explain and review instead. If you do edit a notebook file, tell the owner to run "File: Revert File" in VS Code before saving, or the editor will write the old version back.
- **Check `git status` first and leave the owner's uncommitted changes alone.**
- **Report only what was measured.** Every number in a write-up must come from a run, and the write-up says which. Mark an untested explanation as untested. End with the limits of the result.
- **Write plainly.** First person, short sentences, no hype. A reader with a minute should get the finding from the first screen.
- **Personal details stay on `index.qmd`**, which the owner asked for. Do not add others (email, phone, address) or copy them to other pages unless the owner asks. The repository is public.
- **Text never sits on the moving background.** It goes in a solid box (`main.content` and the table of contents already are). Keep the background still for people who ask for less motion, and keep three.js and the font served from this site, not from another server.
- **Do not commit or push unless the owner asks.** Work on a branch, never directly on `main`. The owner reviews before anything is committed.
- **`notes/optimizer-playground.html` and `notes/relu-boundary-lab.html` are hand-written.** They have no notebook. Do not regenerate or delete them, and keep them under `resources:` in `_quarto.yml`.

## Before you say it is done

1. `quarto render` finishes with no errors or warnings.
2. The changed page loads in `quarto preview` with no console errors and no broken pictures. Test on `localhost`, not `127.0.0.1`: on any other address the site treats its own links as outside links and opens them in a new tab.
3. At a phone width (375 px) the page does not scroll sideways.
4. Say what you changed, what you did not check, and that nothing is committed.
