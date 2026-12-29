---
layout: default
title: Tools
description: Free tools for my students — interactive "get up to speed" tutorials (Git, Python, CSS, SQL), circuit and logic simulators, Arduino/IoT guides, AI explainers, recommended uses for AI assistants, research tools, free textbooks, and my own class apps.
permalink: /tools/
---
{%- comment -%}
  Rendered from _data/tools.yml (categories → tools). Screenshots: assets/img/tools/<id>.jpg,
  made by scripts/tool-shots.py; a tool without one gets its category's icon tile.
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

<nav class="tools-jump animate d3" aria-label="Tool categories">
  {%- for c in site.data.tools %}
  <a href="#{{ c.id }}"><span aria-hidden="true">{{ c.icon }}</span> <span class="lang-en">{{ c.en }}</span><span class="lang-ko">{{ c.ko }}</span></a>
  {%- endfor %}
  <a href="#methods"><span aria-hidden="true">🛠️</span> <span class="lang-en">My Methods</span><span class="lang-ko">작업 방법</span></a>
</nav>

<p class="tools-legend animate d4">
  <span class="tool-tag t-done">✓ <span class="lang-en">Completion</span><span class="lang-ko">완료 인증</span></span>
  <span class="lang-en">screenshot the completion screen or certificate for credit</span><span class="lang-ko">완료 화면·수료증을 캡처해 제출</span>
  &nbsp;·&nbsp; <span class="tool-tag t-ko">한국어</span>
  <span class="lang-en">Korean available</span><span class="lang-ko">한국어 지원</span>
  &nbsp;·&nbsp; <span class="tool-tag t-mine">★</span>
  <span class="lang-en">made by me</span><span class="lang-ko">직접 제작</span>
</p>

{%- for c in site.data.tools %}
<section class="tools-section" id="{{ c.id }}">
  <div class="section-heading">
    <span class="section-label-sm"><span aria-hidden="true">{{ c.icon }}</span> <span class="lang-en">{{ c.en }}</span><span class="lang-ko">{{ c.ko }}</span></span>
    <span class="section-line-sm"></span>
  </div>
  <p class="tools-intro"><span class="lang-en">{{ c.intro_en }}</span><span class="lang-ko">{{ c.intro_ko }}</span></p>
  <div class="tools-grid">
    {%- for t in c.tools %}
    {%- assign _ext = true -%}{%- if t.url contains '://' -%}{%- else -%}{%- assign _ext = false -%}{%- endif -%}
    {%- capture _key -%}|{{ t.id }}|{%- endcapture -%}
    <a class="tool-card{% if t.tags contains 'soon' %} is-soon{% endif %}" href="{% if _ext %}{{ t.url }}{% else %}{{ t.url | relative_url }}{% endif %}"{% if _ext %} target="_blank" rel="noopener"{% endif %}>
      {%- if t.shot != false and _shots contains _key %}
      <span class="tool-shot"><img src="{{ '/assets/img/tools/' | append: t.id | append: '.jpg' | relative_url }}" alt="" loading="lazy" width="480" height="300"></span>
      {%- else %}
      <span class="tool-shot tool-shot-icon" aria-hidden="true">{{ c.icon }}</span>
      {%- endif %}
      <span class="tool-body">
        <span class="tool-name">{{ t.name }}{% if _ext %} <span class="tool-ext" aria-hidden="true">↗</span>{% endif %}</span>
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
        <div class="pol-card-title">{{ m.title }}</div>
        {%- if m.summary %}<div class="pol-excerpt">{{ m.summary }}</div>{% endif %}
        <div class="pol-card-footer"><span class="pol-updated">{% if m.updated %}{{ m.updated | date: '%b %Y' }}{% endif %}</span><span class="pol-arrow">→</span></div>
      </div>
    </a>
    {%- endfor %}
  </div>
  {%- else %}
  <p class="tools-empty"><span class="lang-en">Write-ups on how I work with PDFs, build slides and more — coming soon.</span><span class="lang-ko">PDF 작업, 슬라이드 만들기 등 작업 방법 정리 — 준비 중입니다.</span></p>
  {%- endif %}
</section>
</div>
