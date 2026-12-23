// Shared by /live/index.html (students) and /live/admin.html (professor).
// Colors, the "thoughtful answer" check, and the o / ~ / \ marking rules.
// Change a rule here and both pages follow.
const LIVE = {
  // Bubble colors students pick so they can spot their ID on the screen.
  BUBBLES: ['#D85A30', '#E0A100', '#1D9E75', '#1F78C8', '#7B4FD6', '#D6458E', '#4A4A48', '#0FA3B1', '#8A6D3B', '#5B8C2A'],
  // Answer buttons: color + symbol (symbols help color-blind students).
  ANSWERS: [
    { color: '#E0413A', sym: '▲' },
    { color: '#1F6FD1', sym: '◆' },
    { color: '#C98A00', sym: '●' },
    { color: '#2A9D4B', sym: '■' },
  ],

  esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },

  // Words of a text: Korean and English both split on spaces; punctuation runs dropped.
  words(t) {
    return String(t || '').toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).filter(Boolean);
  },

  // Is this a real attempt at a sentence? Never shown to students as a number.
  // At least 6 words with 4 different ones (Korean: 3 words and 15 Hangul letters),
  // and not one letter repeated ("aaaaaa", "ㅋㅋㅋㅋ").
  thoughtful(t) {
    const w = LIVE.words(t);
    const distinct = new Set(w).size;
    const hangul = (String(t).match(/[가-힣]/g) || []).length;
    const letters = String(t).replace(/[^\p{L}]/gu, '');
    const varied = new Set(letters).size >= Math.min(5, letters.length);
    if (!varied) return false;
    if (hangul >= 15 && w.length >= 3) return true;
    return w.length >= 6 && distinct >= 4;
  },

  // ── marks ────────────────────────────────────────────────────
  // Entrance quiz: o = answered 4+ of 5 (or all but one), ~ = some, \ = none / not here.
  markEntrance(answered, n) {
    if (!answered) return '\\';
    return answered >= Math.max(1, n - 1) ? 'o' : '~';
  },
  // Homework check: o = said Yes + evidence OK + preview check OK; ~ = scanned but not all; \ = no scan.
  markHw(scan, form) {
    if (!scan) return '\\';
    if (!scan.done) return '~';
    const d = scan.data || {}, f = form || {};
    const evOk = !f.evQ || (f.evChoices ? +d.ev === f.evCorrect : LIVE.words(d.ev).length >= 3);
    const pvOk = !f.pvQ || (f.pvChoices ? +d.pv === f.pvCorrect : LIVE.words(d.pv).length >= 1);
    const linkOk = !f.evLink || /^https?:\/\/\S+\.\S+/.test(d.link || '');
    return d.sub === 'yes' && evOk && pvOk && linkOk ? 'o' : '~';
  },
  // Exit ticket: o = every answer thoughtful, ~ = submitted but not all, \ = none.
  markExit(scan, n) {
    if (!scan || !scan.done) return scan ? '~' : '\\';
    const d = scan.data || {};
    for (let i = 0; i < n; i++) if (!LIVE.thoughtful(d['a' + i])) return '~';
    return 'o';
  },
  // Attendance for the day from the scans that ran.
  //   present · late (joined after the quiz started, or first seen mid-class) · left (no exit scan) · absent
  attendance(r, ran) {
    const seen = r.ent || r.hw || r.exit;
    if (!seen) return 'absent';
    let late = ran.entrance && (!r.ent || r.entLate);
    let left = ran.exit && !r.exit;
    if (late && left) return 'late+left';
    return late ? 'late' : left ? 'left' : 'present';
  },
};
if (typeof module !== 'undefined') module.exports = LIVE;
