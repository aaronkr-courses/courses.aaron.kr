# Aaron Snowberger — Courses Site

A **Jekyll site** for Prof. Aaron Snowberger's teaching portfolio across various Korean universities. Hosted on GitHub Pages at [courses.aaron.kr](https://courses.aaron.kr).

## Quick Start

```bash
bundle install
bundle exec jekyll serve --livereload
# → http://localhost:4000
```

**First run:** Copy images from the existing Jekyll site:
```bash
cp -r ../aaronkr-courses.github.io/assets/img/ ./assets/img/
```

## Deploy to GitHub Pages

1. Push to the `main` branch of `aaronkr-courses/aaronkr-courses.github.io`
2. In repo Settings → Pages → Source: **Deploy from branch**, branch `main`, folder `/`
3. Set custom domain: `courses.aaron.kr` (GitHub adds a `CNAME` file automatically)
4. DNS: add a `CNAME` record pointing `courses` → `aaronkr-courses.github.io`

**Auto-generated on every build** (no action needed):
- `sitemap.xml` — via `jekyll-sitemap` plugin
- `robots.txt` — from `robots.txt` source file (Liquid template, uses `site.url`)
- `feed.xml` — via `jekyll-feed` plugin

---

## New Semester Checklist

Everything to update when a new semester starts (e.g. 2027-1):

### 1 · `_config.yml`
- [ ] Add the new semester to `course_categories` (e.g. `2027-1`)

### 1b · `_data/universities.yml` (only if a logo URL changed, or you're teaching somewhere new)
- [ ] Update the `logo:` URL for any university that changed its branding
- [ ] **Teaching at a new university?** Add its entry here (`name`, `name_ko`, `short_ko`, `abbr`, `url`, `logo`, plus `campus`/`campus_en` if it'll appear on Office Hours). That's it — the Archive page's University filter pill appears automatically once you give it a course (see "Course Topic Tags & Archive Filters" below). No edit needed in `_pages/archive.md` or `_includes/archive_filters.html`.

### 1c · `/admin/` → Schedule (private) and `_data/holidays.yml` (public)
- [ ] **Once a year (Dec–Jan):** add next year's public holidays to `_data/holidays.yml` — one `- { date: "YYYY-MM-DD", label: "…" }` line each, including 대체공휴일 (substitute holidays). The government posts the next year's calendar around June–August. Commit + push; the Month and Semester views update on the next deploy.
- [ ] **New term:** /admin/#schedule → ⧉ on the last term → new key (`2027-1`, `2027-w`…) → fix its Start / End and blocks.
- [ ] **During the term:** school-specific dates (보강, 휴강, 개교기념일, exam weeks, grade deadlines) go in **Dates & changes** (or click the day in Month / Semester) — never in the repo.
- [ ] Optional: Export ▾ → Backup of all terms + dates, kept with your class files.

### 2 · Course files — `_courses/YYYY/`
- [ ] Create `_courses/2027/` directory
- [ ] Create one `.md` per course (copy from previous semester, update front matter)
- [ ] Set `now: Yes` on every **active** course; remove/omit from completed ones
- [ ] Set correct `category: 2027-1`
- [ ] Set `uni: <abbr>` (e.g. `uni: ut`) — drives the logo, favicon, and watermark automatically via `_data/universities.yml`
- [ ] Make sure `description:` contains the university's exact `name_ko` from `_data/universities.yml` (e.g. `한국교통대학교`, not the shortened `교통대학교`) — the **homepage** groups courses by a substring match on `description:`, separate from the `uni:` abbr used everywhere else. Easiest: copy `description:` from an existing course at the same university and only edit the section code/semester. See "Adding a New Course" notes below for why this matters.
- [ ] Update `data_file:` to match the new data file name (e.g. `2027/ut_iot_lectures`)
- [ ] Update `information:` (section codes, times, locations, KakaoTalk links, any extra quick-link buttons)
- [ ] Update `grading:` if percentages change
- [ ] Update textbooks (`Main-Text:` / `Supplementary:`)

### 3 · Lecture data files — `_data/YYYY/`
- [ ] Create `_data/2027/` directory
- [ ] Create one `_lectures.yml` per course (copy last semester's, update dates/weeks)
- [ ] Update all `date:` values (M/D format)
- [ ] Update `week:` numbers
- [ ] Add `hw:` / `hw2:` GitHub Classroom assignment links once created
- [ ] Add `slides:` Google Slides URLs as you create them
- [ ] Mark holidays with `skip: true` and/or a title containing "No Class"/"휴강"
- [ ] Test/exam rows are detected from the **title text itself** — no boolean field. A row is styled as an exam row if its title contains the *whole word* `Test`, `Exam`, `Midterm`, or `Final` (English — checked as whole words, so "Example" won't false-trigger), or the substring `시험`/`고사` (Korean). See "Schedule Data Format" below.

### 4 · Announcements — `_data/announcements.yml`
- [ ] Add a "New semester begins" announcement
- [ ] Remove or comment out outdated announcements from last semester

Each entry supports these fields:
```yaml
- date: 2027-03-03        # YYYY-MM-DD (displayed as "Mar 3")
  type: new               # dot color: new | teal | info | warn | error
  title: "English title"
  title_ko: "한국어 제목"  # optional
  body: "English body"    # optional
  body_ko: "한국어 본문"   # optional
  url: "/archive/"        # optional link, defaults to #
  badge: "Spring 2027"    # optional badge label
  badge_type: admin       # optional: course | lab | admin (default: admin)
```
The section is hidden automatically when the file is empty.

### 5 · Office Hours / Today Pill — `_data/office_hours.yml`
- [ ] **Only if your weekday↔university assignment changed** (which university you teach on which day), update the `schedule:` list in `_data/office_hours.yml`. This one file drives the Office Hours week-grid, the Today Pill (homepage + contact page), and the homepage's university-group day labels — do not edit those pages directly.
- [ ] If a campus/room name changed, update `campus`/`campus_en` on that university's entry in `_data/universities.yml` (not `office_hours.yml`)
- [ ] Update KakaoTalk / contact links in `_pages/contact.md` if changed
- [ ] Add a new `vacation:` window entry (start/end MM-DD + label/body copy) at the start of any break — see "Office Hours & Today Pill Data" below

### 6 · Index page — `index.md`
- [ ] Nothing to check here — the Today Pill and homepage university-group day labels read directly from `_data/office_hours.yml` (see step 5)

### 6b · End-of-term notices — `_data/final_notices.yml` (automatic)
- [ ] **Currently OFF** (`enabled: false`). Per course: `final_call: true` + `final_hw_deadline:` + `grades_due:` in its front matter turns it on with your own dates. `enabled: true` = on everywhere with computed dates: every course with a lecture list gets a pink **FINAL HOMEWORK CALL** box in week 14 of its schedule, a banner (course page + homepage) from week 14 to the deadline (the Sunday after its last class), then a yellow **Grading** banner for 21 days.
- [ ] 보강주 / unusual calendar → add to that course's front matter: `final_hw_deadline: 2026-12-20` (and/or `final_call_date:`, `grades_due:`); `final_call: false` turns it off for that course.
- [ ] Check it: open a course page with `?notice_date=YYYY-MM-DD` (e.g. a day in week 14, then a day after the deadline).
- [ ] Week 14 in class: announce it too (slides / e-mail / KakaoTalk). The texts are in `ainedu-tools/templates/notices/`.

### 7 · After the semester ends
- [ ] Set `now: Yes` → remove or set false on all finished courses
- [ ] The archive page auto-updates — no manual changes needed

### 8 · Before committing
- [ ] Run `git status` and confirm every new file (new `.md` course files, new `.yml` data files, new book-cover images) shows up as staged/tracked, **not** under "Untracked files". Unlike edits to existing files, brand-new files are invisible to GitHub Pages until you explicitly `git add` them — this is the #1 cause of "I added courses but they don't show up on the live site" (see CLAUDE.md Bug #24).

---

## Site Map

| URL | File | Description |
|---|---|---|
| `/` | `index.md` | Homepage — today pill, current courses |
| `/archive/` | `_pages/archive.md` | All university courses; year pills switch years (see "Course Archive Pages") |
| `/archive/special/` | `_pages/archive-special.md` | 특강 — Online courses + Special lectures / workshops |
| `/archive/hs/` | `_pages/archive-hs.md` | High school (GPA) — the last archive page |
| `/archive/upcoming/` | `_pages/archive-upcoming.md` | Owner-only: `upcoming: true` + `canceled: true` courses (hidden 🟢🔴 button) |
| `/courses/gpa/2015-2-computer-b/` | `_courses/gpa/*.md` | Global Prodigy Academy (high school) courses, 2013–2019 |
| `/policies/` | `_pages/policies.md` | Shared academic policies |
| `/contact/` | `_pages/contact.md` | Campus schedule + contact |
| `/resources/how-to-get-an-a/` | `_pages/how-to-get-an-a.md` | Study advice + Cal Newport book summary, sticky sidebar TOC |
| `/courses/2026/ut-iot/` | `_courses/2026/ut-iot.md` | IoT course (UT) |
| `/courses/2026/...` | `_courses/2026/*.md` | (2026 courses) |

---

## Design System

### Colors
```css
--accent:  #9b65ff   /* Purple — primary CTAs, headings */
--accent2: #7eb8f7   /* Blue   — secondary buttons */
--accent3: #6dccdd   /* Teal   — card borders, status */
--warn:    #fbbf24   /* Amber  — HW, warnings */
--error:   #fb6f84   /* Pink   — holidays */
```

### Fonts
- `IBM Plex Mono` — nav brand, code labels, badges
- `Playfair Display` — headings, stat numbers
- `DM Sans` — body text (weight 300)

---

## Adding a New Course

1. Create `_courses/YYYY/school-subject.md` with proper front matter
2. Create `_data/YYYY/school_subject_lectures.yml` with week-by-week schedule
3. Done — the nav, homepage, and archive will automatically include it

### Minimal course front matter:
```yaml
---
layout: course
title: Course Title
subtitle: 한국어 부제목
description: SECTION_CODE • YYYY년 N학기 • 대학교이름
uni: ut                         # abbr from _data/universities.yml → drives favicon + watermark
img: assets/img/books/book.jpg  # card thumbnail
importance: 1
category: 2026-1
now: Yes
topic: Systems, BioMed          # optional — overrides the auto-detected Topic pill(s);
                                 # comma-separated for more than one. See "Course Topic
                                 # Tags & Archive Filters" below.
data_file: 2026/school_subject_lectures   # path inside _data/ (no .yml extension)

grading:
  attendance: 10
  midterm: 25
  final: 25
  homework: 25
  project: 15

information:
  - section: 123456
    time: Mon 9am-12pm
    location: Building 101
    kakaotalk: https://open.kakao.com/...
    # Optional — any other key becomes a quick-link button (see "Quick-link buttons")
    "💬 Discussions": https://github.com/.../discussions
    slides: https://...                 # → "🔗 Slides"

Main-Text:
  - text: "주교재"
    author: "Author"
    title: <strong>Book Title</strong>
    publisher: "Publisher | Year"
    link: "https://..."               # button label from the URL: Yes24, Amazon, Kyobo, … else the domain
    # link_label: "Free online"       # optional — overrides the auto label
    # amazon: / ebook: / code:        # optional extra buttons (Amazon, E-book, Code)
    image: books/book.jpg
---
[Overview markdown here]
```

> **Notes:**
> - **Quick-link buttons:** in `information:`, the keys `section`, `links`, `time`, `location`, `kakaotalk`, `classroom`, `github`, `assignments_list` are reserved. `assignments_list: <url>` becomes 📋 Full Assignments List inside the "Resources" group (or the first section if there's no Resources group). Any other key becomes a button at the top of the course page (key = text, value = link). Quote keys with spaces/emoji; a leading emoji becomes the icon (default 🔗), e.g. `"🔬 Scientia": https://sci.aaron.kr/`. See CLAUDE.md → "Quick-link buttons".
> - **Links shared by all sections:** add an entry with `links: <group label>` instead of `section:` (e.g. `- links: EDA 템플릿`), then the link keys. It shows as its own labeled button group under the section links, with no extra section in the header strip.
> - `now: Yes` in YAML is a boolean `true`. The site uses `where_exp: "c", "c.now"` — never `where: "now", "Yes"` (which matches nothing).
> - `uni:` must match an `abbr:` in `_data/universities.yml`. For non-university courses (online, high school), use `logo: https://...` directly instead.
> - **`description:` must contain the university's exact `name_ko` string, or the course silently vanishes from the homepage.** The homepage (`index.md`) does NOT group courses by `uni:` — it does a substring match, `where_exp: "c", "c.description contains uni"`, where `uni` is `_data/universities.yml`'s `name_ko` for that school (e.g. UT's `name_ko` is `한국교통대학교`, not `교통대학교`). If your `description:` uses a shortened/informal Korean name that doesn't contain the exact `name_ko` substring, the course still shows up correctly on `/archive/` (matches by `category:`) and `/contact/` (matches by `uni:` abbr) — only the homepage silently drops it, with no build error or warning. **Always copy the exact `name_ko` value from `_data/universities.yml` into your new course's `description:` field**, or copy the `description:` line from another course at the same university verbatim and just swap the section code/semester.

---

## High School Courses (GPA, 2013–2019)

Every course taught at **Global Prodigy Academy (국제영재아카데미)** has its own page in `_courses/gpa/<year>-<sem>-<slug>.md`, e.g. `_courses/gpa/2015-2-computer-b.md`, with its schedule in `_data/<year>/gpa_<slug>_<spring|fall>_lectures.yml`. Categories are `gpa-<year>-<sem>` (`group: hs`). They were rebuilt from the original syllabi, 18-week plans, and the daily lesson-plan master list; semesters with no surviving plans have listing-only pages (links + a note).

Front matter differs from the university courses in a few ways:

```yaml
init: GPA
logo: /assets/img/gpa-logo.png
img: assets/img/gpa-logo.png          # archive/home thumbnail
category: gpa-2015-2
course_lang: en                       # English classes → page opens in English (see Display Defaults)
grading_type: absolute
information:
  - section: "Period 6"
    time: "Mon–Fri 2:05–3:15"
    location: "GPA @ Jeonju University"
    classroom: https://classroom.google.com/c/...   # → Google Classroom button
    "📄 Syllabus": https://docs.google.com/...
grading_items:                        # free-form grading bar (any number of categories)
  - label: "Coding Projects"
    label_ko: "코딩 프로젝트"
    short: "Code"                     # optional short label inside the bar
    pct: 40
```

`grading_items:` can be used by any course whose grading doesn't fit the fixed `grading:` keys (attendance, homework, quiz, midterm, final, project); colors cycle through the six grade colors. A course with neither shows "Grading breakdown not available."

---

## Course Archive Pages

Every archive page is rendered by one include, `_includes/archive_page.html` (each page file is just front matter + `{% include archive_page.html %}`), picked by `archive_group:`:

| Pill | File | Shows |
|---|---|---|
| 2026 · 2025 · … | `_pages/archive.md` (`uni`) | Every university category (no `group:`), one year at a time |
| Specials / 특강 | `_pages/archive-special.md` (`special`) | `group: special` categories — Online, Special |
| HS / 고등학교 | `_pages/archive-hs.md` (`hs`) | `group: hs` categories — GPA semesters newest → oldest |
| 🟢🔴 (hidden) | `_pages/archive-upcoming.md` (`upcoming`) | 🟢 Upcoming (`upcoming: true`) then 🔴 Canceled (`canceled: true`) |

- **Year pills** are generated from the data (one per year that has a shown course; year = first four characters of the category `key`, so `2027-winter` → 2027) and switch years in the browser — no new page file is ever needed. `/archive/#y2025` links straight to a year.
- The newest year is the default. **From January to June of that year it also shows the whole previous year** (e.g. in spring 2027 the 2027 pill shows 2027-1 + all of 2026); from July on, only its own courses. Every other year's pill always shows just that year.
- **Turning on any filter** (semester, university, level, topic, ✎ To update) shows **all years** at once; clicking a year pill clears the filters again.
- **Upcoming / Canceled:** the 🟢🔴 button sits in the left margin of the pager, invisible until you hover it (just 🔴 when nothing is upcoming), and only opens on **double-click**. Mark a draft with `upcoming: true` (delete the line to publish it) and a canceled course with `canceled: true`; both are hidden from the home page, nav, archive and "other editions".
- **New high-school semesters** go in `_config.yml` `course_categories` with `group: hs`; online courses / workshops use `group: special`.

---

## Course Topic Tags & Archive Filters

Every course shows a colored **Topic pill** (AI/ML, Programming, Web, Data, Systems, EE, BioMed — plus Design and General Ed., used by the high-school courses) on its `index.md` card, its `/archive/` row, and its own course page. By default this is auto-detected from the course `title:` by keyword (e.g. a title containing "database" → Data). The logic lives in one place, `_includes/topic_tag.html`, and is shared by `_includes/course_card.html`, `_pages/archive.md`, and `_layouts/course.html` — **never copy the keyword-match logic into a new template**; always `{% include topic_tag.html course=<obj> %}` instead, or a future topic will silently show correctly in one place and not another (this happened once already — see CLAUDE.md decision #35).

**Overriding the auto-detected topic:** add `topic:` to a course's front matter. It accepts either the label you see in the UI or the internal key, matched loosely (case/punctuation-insensitive) — `topic: AI/ML` and `topic: ai-tag` do the same thing:

```yaml
topic: BioMed                 # single override
topic: Systems, BioMed        # multiple topics — comma-separated, any number
```

A course with multiple topics gets one pill per topic everywhere, and shows up under **every** matching Archive filter pill (a `Systems, BioMed` course appears whether you filter by Systems or by BioMed).

**Adding a brand-new Topic value** (not just overriding which existing one applies): you need two things, since there's no single config file listing the valid topics —
1. Add the new key to the `{%- case _one_norm -%}` block in `_includes/topic_tag.html` (both the override branch and, if it should also auto-detect from certain title keywords, the auto-detect branch)
2. Add its filter pill to `_includes/archive_filters.html`'s Topic `ctrl-row`, and its color to all three of `.tag`/`.item-tag`/`.c-badge` in `_sass/_components.scss` and `_sass/_course.scss` (plus a `[data-theme="light"]` contrast-corrected color) — see CLAUDE.md decision #37 for the existing color mapping and how BioMed's green was picked.

**Archive filter toolbar:** the whole Filters panel (Semester/Univ./Level/Topic/Sort) lives in `_includes/archive_filters.html`, not in `archive.md` itself — edit it there. The **Semester** and **University** rows are generated from data and self-prune to only the values at least one course actually uses:
- Semester pills come from `_config.yml`'s `course_categories`
- University pills come from `_data/universities.yml` — **add a new university there and give it a course, and its filter pill appears automatically.** No edit to `archive_filters.html` needed for that case.

The **Level** and **Topic** rows are hand-maintained lists (there's no small backing data file for those), so adding a Topic value still means editing `archive_filters.html` as described above.

Filters are **per archive page**: Semester and University pills only appear for the categories on the current page. On the Specials (특강) and High School pages the University row becomes a **School** row (one pill per course `init:` — GPA, HS, Eduonix, IETTP), the Level row is hidden, and the Topic row lists the HS topic set.

---

## Schedule Data Format

Each row in `_data/YYYY/school_subject_lectures.yml`:

```yaml
- date: 3/4               # M/D format
  week: 1                 # week number (shown as "Week N" heading)
  title: >                # HTML allowed; use > for multi-line
    <strong>Intro</strong>
  title_ko: >             # optional Korean title
    <strong>소개</strong>
  readings: "Book Ch. 1"  # optional reading hint
  slides: "https://docs.google.com/..."          # thumbnail links here
  slides2: "https://..."                         # optional 2nd slides link
  slides2_title: "Lab Slides"                    # label for slides2 (default: "Slides 2")
  img: 2026/ut-iot/01-intro.jpg                  # thumbnail image (relative to /assets/img/)
  hw: "https://classroom.github.com/..."         # homework link (shown as 과제 → button)
  hw2: "https://classroom.github.com/..."        # optional second HW link
  logistics: >            # optional HTML for logistics column; links are fine here
    <a href="...">Submit here</a>

# No-class / holiday row:
- date: 4/22
  week: 8
  no_class: true
  title: <strong>휴강</strong> (Holiday)

# Test row:
- date: 5/13
  week: 11
  title: <strong>중간고사</strong> Midterm Test
```

**Column layout (table):**
1. **Date** — `date:` + holiday/test styling
2. **Slides thumbnail** — `img:` links to `slides:`; `slides2:` shows below thumbnail
3. **Info** — `week:` heading + `title:` + `readings:`
4. **Logistics** — `logistics:` HTML + `hw:`/`hw2:` buttons

**Optional row fields:** `exam: true|false` overrides the exam detection below (e.g. `exam: false` on a "Final project" week); `week_no: 9` overrides the auto-counted "Week N" label (used when a schedule starts mid-semester or skips weeks).

**Exam/test detection:** `_includes/schedule.html` looks at the `title:` text itself (unless the row sets `exam:`). A row gets the yellow exam styling if its title contains the whole word `Test`, `Exam`, `Midterm`, or `Final` (English titles are stripped of HTML/punctuation and split into words, so only exact-word matches count — a title like "20. A **Example** Inference Task" will NOT false-trigger), or the substring `시험`/`고사` (Korean words don't need whole-word matching since compounds don't use spaces). If a lecture title needs the word "test"/"exam"/"final" without being an actual exam, add `exam: false` to that row.

---

## Office Hours & Today Pill Data

The Office Hours week-grid, the Today Pill (shown on the homepage and the contact page), and the homepage's university-group day labels are **all driven by one file**: `_data/office_hours.yml`. Never hardcode a weekday→university mapping, room/campus name, or vacation date range directly in `_pages/contact.md`, `_includes/today_pill_js.html`, or `index.md` — edit the data files instead.

```yaml
schedule:
  - uni: ut            # abbr from _data/universities.yml
    display_day: 1     # 1=Mon..5=Fri — the ONE day this uni's OH card/pill shows on
    days: [1]           # ALL days this uni meets; used only for the homepage's day label
    lang: ko            # default site language that day + on this uni's course pages
  - uni: jbnu
    display_day: 2
    days: [2, 3]        # homepage shows "Tuesday & Wednesday" for it
    lang: en
    hours: { 3: [0, 13] }  # optional: on Wed, English only before 13:00 (WKU = Korean after)

vacation:
  - start: "06-20"      # MM-DD, inclusive (start > end is fine for windows spanning New Year's)
    end: "08-31"
    icon: "☀"
    label_en: "Summer 2026 — Research & Writing Mode"
    label_ko: "2026년 여름 — 연구 및 집필 모드"
    body_en: "Longer paragraph shown in the vacation banner..."
    body_ko: "..."
```

- **When your weekday/campus assignment changes** (roughly once a year, not per-course): edit `schedule:` in `_data/office_hours.yml`.
- **When a break starts/ends**: add/update a `vacation:` entry. The date check runs client-side in the visitor's browser (not baked in at build time), so it stays accurate even if the site isn't rebuilt for weeks — see CLAUDE.md decision #30.
- **When a university's display name/campus text changes**: edit that university's entry in `_data/universities.yml` (`name`, `name_ko`, `short_ko`, `campus`, `campus_en`, `logo`) — never the OH page directly.
- Adding a new course does **not** require touching this file at all, unless the course also changes which day you're physically on a given campus.

---

## Display Defaults (theme, language, thumbnails, waves)

Set in `_config.yml`:

```yaml
display_defaults:
  theme: dark               # dark | light
  thumbs: true              # course thumbnails on home + archive
  waves: true               # animated hero waves
  lang: ko                  # fallback language
  lang_from_schedule: true  # use today's school `lang` from _data/office_hours.yml
```

How each setting is chosen on a visitor's computer:

1. **Their own choice wins.** Clicking a toggle (🌙/☀️, 한국어/English, 🌊/〰, thumbnails) saves it in that browser's localStorage, and it sticks from then on. Nothing is saved until someone clicks.
2. **Language only:** a course page opens in its school's language (`lang:` on that school's `schedule:` entry, or `course_lang: en|ko` in a course's front matter as an exception). Other pages use the language of the school taught *today* — Tue / Wed morning (JBNU) and Thu (CBNU) → English; Mon, Wed afternoon, Fri → Korean.
3. Otherwise (weekends, vacation, nothing saved) → the `display_defaults` above.

To reset a computer to the defaults, clear the site's data in the browser (or run `localStorage.clear()` in the dev-tools console). All logic lives in `_includes/prefs_js.html` — see CLAUDE.md decision #39.

---

## Updating Your Bio

The instructor box on every course page pulls bio text **live** from `aaronsnowberger.com/bio.json` at page load. To update it:

1. Edit `_data/bio.yml` in the `../aaronsnowberger.com` repo (the "medium" bio, `bios[1]`)
2. Push to GitHub — the courses site will pick up the change automatically on next page load

The static fallback text in `_includes/about_aaron.html` is shown briefly before the fetch completes (or if the fetch fails).

**The fetched bio fields render as HTML, not escaped text** — `about_aaron.html` sets them via `innerHTML`, so `bio_en`/`bio_ko`/`role` in `bio.json` can safely contain tags like `<strong>`/`<em>` and they'll format correctly instead of showing as literal `<strong>` text on the page. This is safe specifically because `bio.json` is authored solely by Aaron on a site only he controls — if that ever changes (e.g. bio.json accepts outside input), this should go back to `textContent` to avoid an XSS hole. See CLAUDE.md decision #36.

---

## Recent Lab Notes (homepage)

The "Recent Lab Notes" section on the homepage (`index.md`, near the bottom) pulls **live** from pailab.io — publishing a new note there is the only step needed; nothing to edit on this site.

1. Add the note as a `.md` file in the correct year folder in the pailab repo: `src/content/notes/YYYY/your-note.md` (see `github.com/aaron-kr/pailab/tree/main/src/content/notes`)
2. Push to `main` — Vercel redeploys pailab.io, which regenerates `https://www.pailab.io/notes.json` (built by `src/pages/notes.json.ts` from the `notes` content collection, newest 8, CORS-enabled)
3. The next time anyone loads courses.aaron.kr's homepage, the JS at the bottom of the Lab Notes section fetches that JSON and replaces the list automatically

The static `<a class="lab-note-row">` rows in `index.md`'s source are a **pre-JS fallback only** (shown briefly before the fetch resolves, or if JS is blocked) — do not hand-edit them when publishing a new note. If you're checking whether this is working via "View Source," you'll always see the stale fallback rows there since View Source never reflects JS-mutated DOM — check the browser's Elements/Inspector panel (or just look at the rendered page) instead.

---

## Key Files

| File | Purpose |
|---|---|
| `_includes/policies.md` | **Single source of truth** for all shared academic policies |
| `_includes/schedule.html` | Renders `<table>` schedule from `_data/YYYY/…_lectures.yml` |
| `_includes/about_aaron.html` | Instructor bio box — fetches from aaronsnowberger.com/bio.json, renders as HTML |
| `_includes/course_card.html` | Card component used on home/archive pages |
| `_includes/topic_tag.html` | **Single source of truth** for a course's Topic pill(s) — auto-detect + `topic:` override |
| `_includes/archive_page.html` | The whole archive page body + pager, shared by every archive page |
| `_includes/archive_filters.html` | Archive page's Filters toolbar — Semester/University rows are data-driven, per page |
| `_sass/_variables.scss` | All color & layout variables |
| `_data/universities.yml` | **Single source of truth** for university logos, names, abbrs, campus names, and URLs |
| `_data/office_hours.yml` | **Single source of truth** for the weekday→university teaching schedule + vacation windows (drives Office Hours page, Today Pill, homepage uni-groups) |
| `_config.yml` | Site settings, course categories (`group: special` = 특강 page, `group: hs` = HS page), `archive.show_todos`, GitHub/social handles, `display_defaults` |
| `_data/nav.yml` | Nav links — edit here to add/remove nav items |
| `_data/announcements.yml` | Homepage announcements strip |

---

## Multi-Site Architecture

| Site | Stack | URL |
|---|---|---|
| **Courses** (this site) | Jekyll on GitHub Pages | [courses.aaron.kr](https://courses.aaron.kr) |
| **Press / CV** | Jekyll on GitHub Pages | [aaronsnowberger.com](https://aaronsnowberger.com) |
| **Research / Lab** | Astro on Vercel | [pailab.io](https://pailab.io) |
| **Personal blog** | Next.js + WordPress | [aaron.kr](https://aaron.kr) |

**Profile image + university logos:** Host at Cloudinary. Same URLs used across all sites.

**Bio endpoint:** `aaronsnowberger.com/bio.json` — served by `bio.json` Jekyll page in the press site repo.
