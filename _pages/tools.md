---
layout: default
title: Tools
description: Free tools for my students — interactive "get up to speed" tutorials (Git, Python, CSS, SQL), circuit and logic simulators, Arduino/IoT guides, AI explainers, recommended uses for AI assistants, research tools, free textbooks, and my own class apps.
permalink: /tools/
---
{%- comment -%}
  Categories: _data/tool_categories.yml (page order). Tools: one file each, _tools/<category>/<id>.md
  (see _tools/_README.md). Within a category: `order:` ascending, tools without `order:` after them
  (alphabetical), and `install: true` (download) tools last. Only the first 3 show until "View all".
  Screenshots: assets/img/tools/<id>.jpg (scripts/tool-shots.py); none → the category's icon tile.
  The nav "Tools" dropdown links to each category's anchor (#id).
{%- endcomment -%}
{%- capture _shots -%}{%- for f in site.static_files -%}{%- if f.path contains '/assets/img/tools/' -%}|{{ f.basename }}|{%- endif -%}{%- endfor -%}{%- endcapture -%}

<div class="wrap">
<header class="page-header">
  <p class="eyebrow animate d1">
    <span class="lang-en">Tools &amp; Resources</span>
    <span class="lang-ko">도구와 자료</span>
  </p>
  <h1 class="animate d2">Tools</h1>
  <p class="hero-desc animate d3">
    <span class="lang-en">Everything I recommend to students, in one place: tutorials to get up to speed before class, simulators for when there's no lab, free textbooks, AI assistants and what each is good for, and research tools. Almost all are free.</span>
    <span class="lang-ko">학생들에게 추천하는 도구를 한곳에 모았습니다. 수업 전 준비 운동용 튜토리얼, 실험실이 없을 때 쓰는 시뮬레이터, 무료 교재, AI 도우미와 각각의 추천 활용법, 연구 도구까지 — 대부분 무료입니다.</span>
  </p>
</header>

{%- capture _chips -%}
  {%- for c in site.data.tool_categories %}
  <a href="#{{ c.id }}"><span aria-hidden="true">{{ c.icon }}</span> <span class="lang-en">{{ c.en }}</span><span class="lang-ko">{{ c.ko }}</span></a>
  {%- endfor %}
  <a href="#methods"><span aria-hidden="true">🛠️</span> <span class="lang-en">My Methods</span><span class="lang-ko">작업 방법</span></a>
{%- endcapture -%}
<div class="tools-jump animate d3" id="tools-jump" role="navigation" aria-label="Tool categories">{{ _chips }}
</div>
<div class="tools-dock" id="tools-dock">
  <div class="wrap"><div class="tools-jump" role="navigation" aria-label="Tool categories (quick menu)">{{ _chips }}
  </div></div>
  <button class="tools-dock-tab" type="button" aria-expanded="false" aria-controls="tools-dock" aria-label="Show categories"><span aria-hidden="true">▾</span></button>
</div>

<p class="tools-legend animate d4">
  <span class="tool-tag t-done">✓ <span class="lang-en">Completion</span><span class="lang-ko">완료 인증</span></span>
  <span class="lang-en">screenshot the completion screen or certificate for credit</span><span class="lang-ko">완료 화면·수료증을 캡처해 제출</span>
  &nbsp;·&nbsp; <span class="tool-tag t-ko">한국어</span>
  <span class="lang-en">Korean available</span><span class="lang-ko">한국어 지원</span>
  &nbsp;·&nbsp; <span class="tool-tag t-dl">⬇ <span class="lang-en">Install</span><span class="lang-ko">설치</span></span>
  <span class="lang-en">desktop app, listed last</span><span class="lang-ko">설치형 프로그램 (맨 뒤에 표시)</span>
  &nbsp;·&nbsp; <span class="tool-tag t-mine">★</span>
  <span class="lang-en">made by me</span><span class="lang-ko">직접 제작</span>
</p>

{%- for c in site.data.tool_categories %}
{%- assign _dir = '_tools/' | append: c.id | append: '/' -%}
{%- assign _cat = site.tools | where_exp: "t", "t.relative_path contains _dir" -%}
{%- assign _web = _cat | where_exp: "t", "t.install != true" | sort: "order", "last" -%}
{%- assign _inst = _cat | where_exp: "t", "t.install == true" | sort: "order", "last" -%}
{%- assign _list = _web | concat: _inst -%}
<section class="tools-section" id="{{ c.id }}">
  <div class="section-heading">
    <span class="section-label-sm"><span aria-hidden="true">{{ c.icon }}</span> <span class="lang-en">{{ c.en }}</span><span class="lang-ko">{{ c.ko }}</span></span>
    <span class="section-line-sm"></span>
  </div>
  <p class="tools-intro"><span class="lang-en">{{ c.intro_en }}</span><span class="lang-ko">{{ c.intro_ko }}</span></p>
  <div class="tools-grid">
    {%- for t in _list %}
    {%- assign _ext = true -%}{%- if t.link contains '://' -%}{%- else -%}{%- assign _ext = false -%}{%- endif -%}
    {%- assign _id = t.slug -%}{%- capture _key -%}|{{ _id }}|{%- endcapture -%}
    <a class="tool-card{% if t.tags contains 'soon' %} is-soon{% endif %}{% if forloop.index > 3 %} is-extra{% endif %}" href="{% if _ext %}{{ t.link }}{% else %}{{ t.link | relative_url }}{% endif %}"{% if _ext %} target="_blank" rel="noopener"{% endif %}>
      {%- if t.shot != false and _shots contains _key %}
      <span class="tool-shot"><img src="{{ '/assets/img/tools/' | append: _id | append: '.jpg' | relative_url }}" alt="" loading="lazy" width="480" height="300"></span>
      {%- else %}
      <span class="tool-shot tool-shot-icon" aria-hidden="true">{{ c.icon }}</span>
      {%- endif %}
      <span class="tool-body">
        <span class="tool-name">{{ t.name }}{% if t.install %} <span class="tool-dl" title="Install / download" aria-label="desktop app">⬇</span>{% endif %}{% if _ext %} <span class="tool-ext" aria-hidden="true">↗</span>{% endif %}</span>
        <span class="tool-tags">
          {%- for g in t.tags -%}
            {%- case g -%}
              {%- when 'free' %}<span class="tool-tag t-free"><span class="lang-en">Free</span><span class="lang-ko">무료</span></span>
              {%- when 'freemium' %}<span class="tool-tag"><span class="lang-en">Free tier</span><span class="lang-ko">부분 무료</span></span>
              {%- when 'paid' %}<span class="tool-tag"><span class="lang-en">Paid</span><span class="lang-ko">유료</span></span>
              {%- when 'done' %}<span class="tool-tag t-done">✓ <span class="lang-en">Completion</span><span class="lang-ko">완료 인증</span></span>
              {%- when 'ko' %}<span class="tool-tag t-ko">한국어</span>
              {%- when 'mine' %}<span class="tool-tag t-mine">★</span>
              {%- when 'soon' %}<span class="tool-tag t-warn"><span class="lang-en">Coming soon</span><span class="lang-ko">준비 중</span></span>
              {%- when 'beta' %}<span class="tool-tag t-warn"><span class="lang-en">Beta</span><span class="lang-ko">테스트 중</span></span>
            {%- endcase -%}
          {%- endfor -%}
          {%- if t.install %}<span class="tool-tag t-dl">⬇ <span class="lang-en">Install</span><span class="lang-ko">설치</span></span>{% endif -%}
        </span>
        <span class="tool-desc"><span class="lang-en">{{ t.en }}</span><span class="lang-ko">{{ t.ko }}</span></span>
        {%- if t.use_en %}
        <span class="tool-use"><strong><span class="lang-en">Best for:</span><span class="lang-ko">추천:</span></strong> <span class="lang-en">{{ t.use_en }}</span><span class="lang-ko">{{ t.use_ko }}</span></span>
        {%- endif %}
        {%- if t.fits %}
        <span class="tool-for">{{ t.fits }}</span>
        {%- endif %}
      </span>
    </a>
    {%- endfor %}
  </div>
  {%- if _list.size > 3 %}
  <button class="tools-more" type="button" hidden aria-expanded="false" data-n="{{ _list.size }}"><span class="lang-en">View all {{ _list.size }} ▾</span><span class="lang-ko">전체 보기 ({{ _list.size }}) ▾</span></button>
  {%- endif %}
  {%- if c.id == 'ai-assist' %}
  <p class="tools-note"><a href="{{ '/policies/ai/' | relative_url }}"><span class="lang-en">Read the AI Tool Use policy →</span><span class="lang-ko">AI 사용 정책 보기 →</span></a></p>
  {%- endif %}
</section>
{%- endfor %}

<section class="tools-section" id="methods">
  <div class="section-heading">
    <span class="section-label-sm"><span aria-hidden="true">🛠️</span> <span class="lang-en">My Methods</span><span class="lang-ko">작업 방법</span></span>
    <span class="section-line-sm"></span>
  </div>
  {%- assign _methods = site.methods | sort: "updated" | reverse | sort: "order", "last" -%}
  {%- if _methods.size > 0 %}
  <div class="policy-grid">
    {%- for m in _methods %}
    <a class="pol-card" href="{{ m.url | relative_url }}">
      <div class="pol-card-body">
        <span class="pol-code">METHOD &mdash; {{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>
        <div class="pol-card-title">{% if m.title_ko %}<span class="lang-en">{{ m.title }}</span><span class="lang-ko">{{ m.title_ko }}</span>{% else %}{{ m.title }}{% endif %}</div>
        {%- if m.summary %}<div class="pol-excerpt">{% if m.summary_ko %}<span class="lang-en">{{ m.summary }}</span><span class="lang-ko">{{ m.summary_ko }}</span>{% else %}{{ m.summary }}{% endif %}</div>{% endif %}
        <div class="pol-card-footer"><span class="pol-updated">{% if m.updated %}{{ m.updated | date: '%b %Y' }}{% endif %}</span><span class="pol-arrow">→</span></div>
      </div>
    </a>
    {%- endfor %}
  </div>
  {%- endif %}
  <p class="tools-note"><span class="lang-en">More for teachers, from entrance quizzes to grading, is on <a href="https://aaron-kr.github.io/ainedu.org/methods/">ainedu.org ↗</a>.</span><span class="lang-ko">입장 퀴즈부터 채점까지, 교수자를 위한 다른 방법은 <a href="https://aaron-kr.github.io/ainedu.org/methods/">ainedu.org ↗</a>에 있습니다.</span></p>
</section>
</div>

<button class="tools-top" id="tools-top" type="button" aria-label="Back to top" title="Back to top">↑</button>

<script>
(function () {
  // Floating "back to top" — shows after the first screen.
  var top = document.getElementById('tools-top');
  if (top) {
    var onScroll = function () { top.classList.toggle('is-shown', window.scrollY > 700); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // "View all": collapse each category to its first row (3 cards). No JS → everything shows.
  document.querySelectorAll('.tools-section').forEach(function (sec) {
    var btn = sec.querySelector('.tools-more');
    if (!btn) return;
    var n = btn.dataset.n, en = btn.querySelector('.lang-en'), ko = btn.querySelector('.lang-ko');
    sec.classList.add('is-collapsed'); btn.hidden = false;
    btn.addEventListener('click', function () {
      var open = sec.classList.toggle('is-collapsed') === false;
      btn.setAttribute('aria-expanded', open);
      en.textContent = open ? 'Show less ▴' : 'View all ' + n + ' ▾';
      ko.textContent = open ? '접기 ▴' : '전체 보기 (' + n + ') ▾';
      if (!open) sec.scrollIntoView({ block: 'start' });
    });
  });

  // Category dock: appears (folded to a ▾ tab) once the page's chip bar scrolls away.
  var dock = document.getElementById('tools-dock'), bar = document.getElementById('tools-jump');
  if (!dock || !bar || !('IntersectionObserver' in window)) return;
  var tab = dock.querySelector('.tools-dock-tab'), timer = null;
  dock.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
  function setOpen(open) {
    dock.classList.toggle('is-open', open);
    tab.setAttribute('aria-expanded', open);
    tab.setAttribute('aria-label', open ? 'Hide categories' : 'Show categories');
    dock.querySelectorAll('a').forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    clearTimeout(timer);
    if (open) timer = setTimeout(function () { setOpen(false); }, 2500);   // auto-fold
  }
  tab.addEventListener('click', function () { setOpen(!dock.classList.contains('is-open')); });
  dock.addEventListener('mouseenter', function () { clearTimeout(timer); });
  dock.addEventListener('mouseleave', function () { if (dock.classList.contains('is-open')) setOpen(true); });
  dock.addEventListener('focusin', function () { clearTimeout(timer); });
  dock.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  new IntersectionObserver(function (es) {
    var away = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
    dock.classList.toggle('is-active', away);
    if (!away) setOpen(false);
  }).observe(bar);
})();
</script>
