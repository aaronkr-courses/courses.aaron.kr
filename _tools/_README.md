# Tools — one file per tool

Every card on https://courses.aaron.kr/tools/ is one file here:

    _tools/<category>/<id>.md

- **Folder = category.** Folder names match the `id`s in `_data/tool_categories.yml`
  (which also sets the category order, icon, titles and intro). Move a tool = move its file.
- **File name = id.** It is also the screenshot name: `assets/img/tools/<id>.jpg`.

## Add a tool

Copy any file in the same folder, rename it, edit the front matter:

```yaml
---
name: Logisim.app
link: "https://logisim.app/"
order: 5                 # smaller = earlier in its category (tools without order: go after, A→Z)
install: true            # optional: desktop app → ⬇ badge, always listed after the web tools
tags: [free, ko]         # free | freemium | paid | done | ko | soon | beta | mine
fits: Digital Engineering, Computer Architecture   # optional, small grey line
en: One sentence in English.
ko: 한국어 한 문장.
use_en: Optional "Best for:" line.
use_ko: 선택 사항 "추천:" 줄.
shot: false              # optional: never screenshot (sites that block it); icon tile instead
---
```

`link:` (not `url:` — Jekyll reserves `url` for its own page addresses).
Quote a value (`"…"`) if it contains `: ` or starts with a special character.

## Reorder

Change `order:` numbers. The current ones go 10, 20, 30… so there is room to slot a tool
in between (e.g. `order: 15`). Only the first 3 in each category show until "View all".

## Screenshots

    python scripts/tool-shots.py              # every tool that has no screenshot yet
    python scripts/tool-shots.py wokwi erdplus  # (re)do just these
    SHOT_BUDGET=25000 python scripts/tool-shots.py slow-site   # give a slow page more time

Or drop your own 480×300 JPG at `assets/img/tools/<id>.jpg` (any 16:10 image works).
