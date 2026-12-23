# Talk Feedback — setup and use

Live talk ratings for team presentations, research talks and conference talks.
One **permanent QR code per event** always points at whichever talk is open now.

| Page | URL |
|---|---|
| Host dashboard | `https://courses.aaron.kr/feedback/admin.html` |
| Audience (QR target) | `https://courses.aaron.kr/feedback/?e=EVENTCODE` |
| Team report (share link) | `https://courses.aaron.kr/feedback/report.html?r=TOKEN` |

It runs in the **same Firebase project** as `/attend/` and loads the same generated
`../attend/firebase-config.js`, so there are no new GitHub Secrets and no workflow changes.

---

## One-time Firebase setup (2 steps)

1. **Turn on Anonymous sign-in.**
   Firebase Console → *Authentication* → *Sign-in method* → *Add new provider* → **Anonymous** → Enable → Save.
   Audience phones sign in anonymously in the background (no login screen). That gives each
   device a stable id, which is what lets the rules enforce *one response per person per talk*,
   *edit until it closes* and *can't rate your own team*.

2. **Publish the updated rules.**
   Firebase Console → *Firestore Database* → *Rules* → replace everything with the contents of
   [`attend/firestore.rules`](../attend/firestore.rules) → replace `YOUR_EMAIL` (now in one place,
   the `isProf()` function) → **Publish**.
   A Firebase project has only one rules file, so that file now covers both apps.
   The attend rules inside it are unchanged.

Nothing else is needed:

- `courses.aaron.kr` is already an authorized domain (Authentication → Settings).
- All queries are single-field, so **no composite indexes** are needed.
- If the API key has *website* restrictions, `courses.aaron.kr/*` already covers `/feedback/`.

---

## Running a session

1. **New event:** name it and pick the audience.
   - *Classroom*: on first scan, students enter name, student ID and **my team**. The host sees who rated what (participation); students and teams only ever see anonymous results.
   - *Conference*: anonymous, one response per device.
2. **New session:** pick the type:
   - *Peer rating*: 1–5 per criterion, optional comment, results ranked by a normalized score.
   - *Feedback* (research talks): Clear / Needs work / Missing, **required comment (15+ chars)**, no ranking.

   Then edit the criteria (one per line, `Label | help text`) and set the window (minutes).
3. **＋ Add talks tab:** paste one talk per line, `Team | Title | member, member`. Spreadsheet
   columns pasted with tabs also work. Team names must be spelled the same everywhere,
   because they are what hides a talk from its own team. After adding, the page returns to
   Live control.
4. **Live control:** everything else happens on this tab.
   - **▶ Open next talk** opens the first waiting talk in the queue and closes the open one.
     The talk closes on its own when the timer runs out, and the server rejects late responses
     even if the laptop sleeps (20 s grace). There are also buttons for ＋2 min, Close now and
     Reopen. During the session the host sees only response counts, not scores.
   - In the queue, drag the **⋮⋮** handle to reorder talks, **✎** to edit one and **🗑** to delete
     it along with its responses.
   - **🗑 Delete session** is in the *Edit session* form. **🗑 Delete event** is next to the QR code
     and asks you to type the event code. Each delete also removes everything inside it
     (talks, responses, registrations, published report links), so export the CSVs first.
5. **Results tab** (host only):
   - Per talk: n, mean per criterion, overall mean, median, **normalized score**, and comments.
   - Ranking and "Best ‹criterion›" awards (awards need at least 3 responses).
   - Participation: how many talks each person rated, out of the talks they were eligible for. Use *reset* if a student picked the wrong team; their ratings are kept.
   - Select several sessions to compare them side by side. Sessions with the same criteria get the same columns.
   - **Ratings CSV**: `session, talk, team, rater_id, criterion, score, comment, timestamp`. One row per rating per criterion. `rater_id` is a hash.
   - **Participation CSV**: for participation credit.
   - **Publish team reports**: one private link per talk, showing only that team's scores and anonymous comments (no ranking). Read the comments first. Publishing again updates the same links.

### Normalized score

Each rater's overall score for a talk (the mean of their criteria) is turned into a z-score
against all the talks *that rater* rated in the session. The z-scores are then averaged per
talk. A harsh rater and a generous rater count the same, so the order of talks and
generous raters matter less. 0 means average, and the ranking uses this column. The raw mean
and the median are shown next to it.

---

## Data (Firestore collections, all prefixed `fb_`)

| Collection | Doc id | Written by |
|---|---|---|
| `fb_events` | event code (6 chars) | host |
| `fb_sessions` | auto | host |
| `fb_talks` | auto | host |
| `fb_raters` | `<eventCode>_<uid>` | audience (once) |
| `fb_ratings` | `<talkId>_<uid>` | audience, editable while the talk is open |
| `fb_reports` | random 24-char token | host (Publish) |

The audience can read only single documents by id: the event, the open talk, its session,
and their own rater and rating docs. They cannot list anything or read other people's
ratings.

## Differences from the original spec

- The QR URL is `/feedback/?e=CODE` instead of `/r/CODE`, because GitHub Pages has no server-side routing.
- The audience page updates live through a Firestore listener instead of polling every 5 s.
- The CSV has an extra `team` column.
- Classroom raters are counted by student ID, so a student who rates from two devices counts once (latest response wins).

## Admin notes page (`/admin/`)

1. Firebase console → Firestore → Rules: paste the whole `attend/firestore.rules` again (it now has an `admin_notes` block) and **Publish**.
2. Open `/admin/`, sign in with the professor Google account.
3. Tabs are note categories. **+ New** to type (autosaves), **Import .md** for a file Claude gives you (front matter `title`, `course`, `cat: course|cqi|feedback|admin`).
4. **`/admin/` is the one place to sign in**: its header tabs open Notes, Attendance (`#attend`), Talk feedback (`#feedback`) and Live (`#live`); the app pages load inside it with one sign-in. The old addresses (`/attend/admin.html`, `/feedback/admin.html`, `/live/admin.html`) still work on their own. Signed in while the window is open; signed out after 30 minutes without activity (never during a live class session). Closing the window signs out.
