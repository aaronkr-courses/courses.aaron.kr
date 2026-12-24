---
layout: default
title: Line Break Remover
description: Remove line breaks from text copied out of a PDF or textbook — keeps paragraphs, rejoins hyphenated words, removes extra spaces. Runs in your browser; nothing is uploaded.
permalink: /tools/linebreaks/
---

<div class="wrap">
<header class="page-header lb-header">
  <p class="eyebrow animate d1"><a href="{{ '/tools/' | relative_url }}"><span class="lang-en">Tools</span><span class="lang-ko">도구</span></a></p>
  <h1 class="animate d2">Line Break <em>Remover</em></h1>
  <p class="hero-desc animate d3">
    <span class="lang-en">Paste text copied from a PDF or textbook. The clean version appears on the right — copy it into an AI chat, a document or your notes. It runs in your browser; nothing is uploaded.</span>
    <span class="lang-ko">PDF나 교재에서 복사한 글을 붙여넣으세요. 오른쪽에 정리된 글이 바로 나타납니다 — AI 채팅, 문서, 노트에 복사해 쓰세요. 브라우저에서만 실행되며 아무것도 업로드되지 않습니다.</span>
  </p>
</header>

<section class="lb-tool">
  <div class="lb-options">
    <label><input type="checkbox" id="lb-paras" checked> <span class="lang-en">Keep paragraphs (blank lines)</span><span class="lang-ko">문단 유지 (빈 줄)</span></label>
    <label><input type="checkbox" id="lb-hyph" checked> <span class="lang-en">Rejoin words split by a hyphen (“exam-⏎ple” → “example”)</span><span class="lang-ko">하이픈으로 나뉜 단어 잇기</span></label>
    <label><input type="checkbox" id="lb-space" checked> <span class="lang-en">Remove extra spaces</span><span class="lang-ko">불필요한 공백 제거</span></label>
  </div>
  <div class="lb-panes">
    <div class="lb-pane">
      <div class="lb-head"><span class="lang-en">Paste here</span><span class="lang-ko">여기에 붙여넣기</span>
        <button type="button" class="lb-btn" id="lb-clear"><span class="lang-en">Clear</span><span class="lang-ko">지우기</span></button></div>
      <textarea id="lb-in" spellcheck="false" placeholder="Paste text with broken lines…  ·  줄이 끊긴 글을 붙여넣으세요…"></textarea>
    </div>
    <div class="lb-pane">
      <div class="lb-head"><span class="lang-en">Clean text</span><span class="lang-ko">정리된 글</span>
        <button type="button" class="lb-btn lb-primary" id="lb-copy"><span class="lang-en">Copy</span><span class="lang-ko">복사</span></button></div>
      <textarea id="lb-out" spellcheck="false" readonly></textarea>
    </div>
  </div>
  <p class="lb-stats" id="lb-stats" aria-live="polite"></p>
</section>
</div>

<script>
(function () {
  const $ = id => document.getElementById(id);
  const inp = $('lb-in'), out = $('lb-out'), stats = $('lb-stats');
  const ko = () => document.documentElement.classList.contains('ko');

  function clean(t, o) {
    t = t.replace(/\r\n?/g, '\n')
         .replace(/­/g, '')                       // soft hyphens from PDFs
         .replace(/[ \t - 　]/g, ' ') // odd spaces → normal space
         .replace(/[​﻿]/g, '')               // zero-width characters
         .replace(/[ ]+\n/g, '\n');                    // spaces at line ends
    if (o.hyph) t = t.replace(/(\p{L})[-‐]\n[ ]*(\p{Ll})/gu, '$1$2');  // "exam-\nple" → "example"
    const paras = o.paras ? t.split(/\n[ ]*\n+/) : [t];
    return paras.map(p => {
      p = p.replace(/[-‐]\n[ ]*/g, '-')   // a hyphen kept at a line end ("COVID-\n19")
           .replace(/[ ]*\n[ ]*/g, ' ');
      if (o.space) p = p.replace(/ {2,}/g, ' ');
      return p.trim();
    }).filter(Boolean).join(o.paras ? '\n\n' : ' ');
  }

  function run() {
    const t = inp.value;
    const r = clean(t, { paras: $('lb-paras').checked, hyph: $('lb-hyph').checked, space: $('lb-space').checked });
    out.value = r;
    if (!t.trim()) { stats.textContent = ''; return; }
    const lines = (t.match(/\n/g) || []).length - (r.match(/\n/g) || []).length;
    const words = (r.match(/\S+/g) || []).length;
    stats.textContent = ko()
      ? `줄바꿈 ${lines.toLocaleString()}개 제거 · 단어 ${words.toLocaleString()}개 · 글자 ${r.length.toLocaleString()}자`
      : `${lines.toLocaleString()} line breaks removed · ${words.toLocaleString()} words · ${r.length.toLocaleString()} characters`;
  }

  inp.addEventListener('input', run);
  ['lb-paras', 'lb-hyph', 'lb-space'].forEach(id => $(id).addEventListener('change', run));
  $('lb-clear').addEventListener('click', () => { inp.value = ''; run(); inp.focus(); });
  $('lb-copy').addEventListener('click', async () => {
    if (!out.value) return;
    try { await navigator.clipboard.writeText(out.value); }
    catch (e) { out.select(); document.execCommand('copy'); }
    const b = $('lb-copy'), old = b.innerHTML;
    b.innerHTML = ko() ? '복사됨 ✓' : 'Copied ✓';
    setTimeout(() => { b.innerHTML = old; }, 1400);
  });
  run();
})();
</script>
