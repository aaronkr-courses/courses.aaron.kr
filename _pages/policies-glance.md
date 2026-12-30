---
layout: default
title: Policies at a Glance
description: Every course policy of Prof. Aaron Snowberger in three bullets each, plus how to get an A. One slide per policy.
permalink: /policies/at-a-glance/
---
{%- comment -%} All text comes from _data/policy_glance.yml (the one source). This page only lays it out. {%- endcomment -%}
<div class="wrap">
<header class="page-header">
  <p class="eyebrow animate d1"><span class="lang-en">Academic Policy</span><span class="lang-ko">학사 규정</span></p>
  <h1 class="animate d2"><span class="lang-en">Policies<br><em>at a Glance</em></span><span class="lang-ko">한눈에 보는<br><em>정책</em></span></h1>
  <p class="hero-desc animate d3">
    <span class="lang-en">Every policy in three bullets. Click a title for the full policy.</span>
    <span class="lang-ko">모든 정책을 세 줄로. 제목을 누르면 전체 정책을 볼 수 있습니다.</span>
  </p>
  <button type="button" class="back-btn glance-present-btn" id="glance-present">▶ <span class="lang-en">Present</span><span class="lang-ko">발표 모드</span></button>
</header>

<div class="glance-deck" id="glance-deck">
{%- for g in site.data.policy_glance -%}
{% include glance_box.html key=g.key title=true %}
{%- endfor -%}
</div>
<p class="glance-hint"><span class="lang-en">Present: ← → or click to move · Esc to leave · press K to switch language</span><span class="lang-ko">발표 모드: ← → 또는 클릭으로 이동 · Esc로 종료 · K로 언어 전환</span></p>
</div>

<script>
(function () {
  var deck = document.getElementById('glance-deck'), slides = deck.querySelectorAll('.glance-slide'), i = 0;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-current', k === i); });
  }
  function start() {
    document.documentElement.classList.add('glance-presenting');
    if (deck.requestFullscreen) deck.requestFullscreen().catch(function () {});
    var h = location.hash.replace('#glance-', '');
    var k = Array.prototype.findIndex.call(slides, function (s) { return s.id === 'glance-' + h; });
    show(k >= 0 ? k : 0);
  }
  function stop() {
    document.documentElement.classList.remove('glance-presenting');
    if (document.fullscreenElement) document.exitFullscreen();
  }
  document.getElementById('glance-present').addEventListener('click', start);
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) stop(); });
  deck.addEventListener('click', function (e) {
    if (!document.documentElement.classList.contains('glance-presenting') || e.target.closest('a')) return;
    show(e.clientX < window.innerWidth / 3 ? i - 1 : i + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (!document.documentElement.classList.contains('glance-presenting')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { show(i + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { show(i - 1); e.preventDefault(); }
    else if (e.key === 'Escape') stop();
    else if (e.key === 'k' || e.key === 'K') document.documentElement.classList.toggle('ko');
  });
})();
</script>
