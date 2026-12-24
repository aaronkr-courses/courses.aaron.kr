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

  // ── identical-text check ─────────────────────────────────────
  // items: [{ sid, field, text, link? }]. Returns pairs of DIFFERENT students whose answers
  // to the same field are identical after normalising (case, punctuation, spacing), or
  // nearly identical (6+ words, 85%+ of the words shared). Short answers (< 4 words) are
  // skipped — "yes it works" can honestly match. Links must match exactly.
  // Screening only: a pair is a reason to look, never proof.
  sameText(items) {
    const norm = it => it.link ? String(it.text || '').trim().toLowerCase().replace(/\/+$/, '') : LIVE.words(it.text).join(' ');
    const byField = {};
    items.forEach(it => { const k = norm(it); if (!k) return; if (!it.link && k.split(' ').length < 4) return;
      (byField[it.field] = byField[it.field] || []).push({ ...it, k, set: new Set(k.split(' ')) }); });
    const pairs = [];
    Object.entries(byField).forEach(([field, L]) => {
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
        const a = L[i], b = L[j]; if (a.sid === b.sid) continue;
        if (a.k === b.k) { pairs.push({ field, a: a.sid, b: b.sid, exact: true }); continue; }
        if (a.link || a.set.size < 6 || b.set.size < 6) continue;
        let both = 0; a.set.forEach(w => { if (b.set.has(w)) both++; });
        if (both / (a.set.size + b.set.size - both) >= 0.85) pairs.push({ field, a: a.sid, b: b.sid, exact: false });
      }
    });
    return pairs;
  },

  // ── PollEverywhere-style summaries (projector) ───────────────
  // Most frequent whole answers (normalised), e.g. "python" ×12.
  topAnswers(texts, n = 8) {
    const c = {}, shown = {};
    texts.forEach(t => { const k = LIVE.words(t).join(' '); if (!k) return; c[k] = (c[k] || 0) + 1; shown[k] = shown[k] || String(t).trim(); });
    return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n).map(([k, count]) => ({ text: shown[k], count }));
  },
  // Most frequent words, without filler words and common Korean particles (인공지능은 → 인공지능).
  STOP: new Set(('a an the and or but if of to in on at for with by from as is are was were be been it its this that these those i me my we our you your he she they them ' +
    'do does did not no yes so very really just also can could will would should what how why when which who about there their than then too more most some any all ' +
    '것 수 저 제 나 내 그 이 더 좀 잘 및 등 때 거 게 건 걸 있다 없다 하다 있는 없는 그리고 하지만 그래서 정말 너무 아주 조금 많이').split(' ')),
  topWords(texts, n = 30) {
    const c = {};
    texts.forEach(t => LIVE.words(t).forEach(w => {
      if (/[가-힣]{3,}$/.test(w)) w = w.replace(/(으로|에서|에게|까지|부터|은|는|이|가|을|를|에|의|도|로|와|과|만)$/, '');
      if (w.length < 2 || LIVE.STOP.has(w) || /^\d+$/.test(w)) return;
      c[w] = (c[w] || 0) + 1;
    }));
    return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n).map(([word, count]) => ({ word, count }));
  },

  // ── marks ────────────────────────────────────────────────────
  // Entrance quiz: o = answered 4+ of 5 (or all but one), ~ = some, \ = none / not here.
  // A check-in with no quiz (survey only, e.g. the first class) is o for everyone who joined.
  markEntrance(answered, n) {
    if (!n) return 'o';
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
