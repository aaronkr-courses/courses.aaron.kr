# /live/ — entrance quiz · homework check · exit ticket

Three QR scans per class: no paper to collect, and three o / ~ / \ marks per class plus an attendance record.

| Page | Who | What |
|---|---|---|
| `/admin/#live` (or `/live/admin.html`) | professor (Google sign-in, same account as /attend/) | question sets, running the class on the projector, results + exports |
| `/live/?t=…` | students (from the QR) | check in, answer, review |

Same Firebase project and config as `/attend/` and `/feedback/` (`../attend/firebase-config.js`, `../attend/classes.js`, `../admin/session.js`). Collections start with `lv_`. The rules live in `attend/firestore.rules` (one rules file for the whole project).

## Setup (once)

1. Publish `attend/firestore.rules` in Firebase Console → Firestore → Rules (it now has a LIVE section).
2. Anonymous sign-in must be enabled (it already is if /feedback/ works).
3. Classes come from `attend/classes.js`. `students:` is the number shown as "38 / 45" on the screen.

## One class, one screen

1. **① Entrance quiz** (about 10 minutes in). The screen shows a big QR and, on the right, a bubble for each student who checks in, showing only their ID, in the color they picked. Students type their ID and name. Press **Start quiz** when the count looks right; joining closes, so late students can't take it. If someone was held up for a real reason, press **Let a late student in**: a small QR appears and that student is marked *late*.
2. Each question: big text (and an image, if any), four colored answers, a timer. Phones show only the four colored buttons, never the question text. One tap, no changes. When time is up, the correct answer is shown with how many chose each option. The next question starts after the reveal time (5 s), or press **Hold**.
3. After the last question, each phone shows **only that student's** questions, marked right or wrong, as a study list. "My past reviews" on the phone lists every earlier quiz taken on that phone. The projector shows % right per question; red bars are the ones to re-teach.
4. **② Homework check** (any time mid-class). The phone asks:
   - Last week: did you submit (Yes / Partly / No)? Plus an **evidence question**, something only a person who did the homework can answer (multiple choice or typed). Optionally it also asks for their GitHub or Classroom link.
   - This week: the **preview** (a few lines, with no links, so nobody starts it during the lecture), then one **check question** about the preview, so a tap alone isn't enough.
5. **③ Exit ticket** (last minutes). The phone shows 1–3 prompts. There is no visible minimum. If an answer is too thin (under ~6 words, or "......" / "ㅋㅋㅋ"), the phone asks once: *"Can you add one more sentence — why, or an example?"*, and a second press submits anyway. Pasting into the boxes is blocked.
6. **■ End class & save marks** computes everything into the Results tab.

Keyboard on the projector: **Space** = the main button, **R** = 🎲 spot check, **+ / −** = QR size (it starts at ~70% of the screen height), **A** = 📊 answers / people, **Esc** = back to the dashboard (the class keeps running). If the page reloads mid-class, it picks up where it was.

### Extras (December 2026)

- **Entrance survey.** Up to 3 questions per set, asked *on the phone* in the check-in form (unlike quiz questions). Options blank = free response; `A | B | C` = one tap. A set with a survey and no quiz is a plain check-in + survey (e.g. the first class): the main button says **Close check-in**, and everyone who joined gets o. Results → **Survey CSV**.
- **📊 Answers** (projector, PollEverywhere-style, no names): choice questions as bars; free answers as the most frequent answers (×count) plus a word cloud (filler words and common Korean particles removed). Works for the survey, typed homework answers and exit tickets. Off until you press it, so students' exit answers are never shown by accident.
- **🎲 Spot check.** Picks a random checked-in student of the open step who has not been picked today, shows ID (+ seat; name only after **Show name**). Mark **✓ Here** / **✗ Not here**; Results shows the flag (red for not here).
- **Same-text check** at every step: two students with identical answers (after case, punctuation and spacing), nearly identical answers (6+ words, 85% shared words), or the same link. Answers under 4 words are ignored. Live count on the projector bar (`⚠ same text: N students`), details as flags in Results. A reason to look, never proof.
- **Seat number** (Run → *Ask for seat number*): students type the number on their desk at each check-in. Flags: two IDs on one seat, and one ID whose seat changed during class. The seat also appears on the bubbles and in the spot check, so you can walk to it. There is no seat map; any label works (14, B3).

## Marks (rules are in `live-common.js`, one place)

| Scan | o | ~ | \ |
|---|---|---|---|
| Entrance quiz | checked in on time and answered all but one (4 of 5) | answered fewer | absent / answered none |
| Homework check | "Yes" + evidence answer right (typed: 3+ words) + preview check right (+ link, if asked) | scanned but something missing or wrong | no scan |
| Exit ticket | every answer is a real sentence (6+ words, 4 different; Korean 3 words / 15 letters) | submitted but some answers thin | none |

Correctness never changes the entrance mark. The quiz score is saved separately, for you only.

**Attendance for the day:** present = entrance on time + exit; **late** = joined after the quiz started, or first seen at ② or ③; **left** = no exit ticket; **absent** = no scans. In Results, late / left are yellow and absent is red: those are the ones to fix in the school system. Click any mark to change it (your change is kept if you recompute).

## Question bank (a Google Sheet)

Keep one long Sheet. Copy rows, including the header, and paste them into **Question sets → Import**; a CSV file works too. **Export CSV** writes the same format back. Template: `live/bank-template.csv`.

| column | meaning |
|---|---|
| `class` | class id or name from `classes.js`; blank = the class selected at the top |
| `week` | week number (one set per class per week) |
| `part` | `set` (text = title, seconds = default per question) · `survey` (a–d = options, blank = free response; more than 4 options: `A | B | C | D | E` in `a`) · `quiz` · `hw_evidence` · `hw_link` · `hw_preview` · `hw_check` · `exit` |
| `seconds` | quiz: this question only; `hw_evidence`: the homework check's time; first `exit` row: the exit ticket's time |
| `text` | question / prompt / preview text (line breaks allowed) |
| `a`–`d`, `correct` | answers and the right one (`A`–`D`); empty a–d on `hw_evidence` = typed answer |
| `image` | image URL for a quiz question (or upload in the editor) |

Importing a week replaces only the parts present in the import (e.g. only its quiz questions).

## Exports → the FINAL workbook

- **Homework CSV**: `id, name, MM/DD quiz, MM/DD homework, MM/DD exit, …` with o / ~ / \. Add it to the class's `final.homework` list in the attendance config, for example `{"file": "<class folder>/live-homework_<class id>.csv"}`. `final_sheet.py` reads it like any homework CSV.
- **Attendance CSV**: `.` present · `x` late · `e` left early · `/` absent (the same symbols as /attend/'s gradebook).
- **Quiz scores CSV**: correct answers per day (reference only).
- **Exit answers CSV**: one day's exit tickets, to read before the next class.
- **Survey CSV**: one day's entrance-survey answers (id, name, seat, one column per question).

## Not done yet

Writing attendance straight into the Google attendance Sheet (needs the Sheet's layout).
