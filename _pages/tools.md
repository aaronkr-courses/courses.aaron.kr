---
layout: default
title: Tools
description: Small tools and work methods from Prof. Aaron Snowberger — a line break remover for text copied from PDFs and textbooks, write-ups on working with PDFs and slides, and links to Scientia AI and ainedu.org.
permalink: /tools/
---

<div class="wrap">
<header class="page-header">
  <p class="eyebrow animate d1">
    <span class="lang-en">Tools &amp; Methods</span>
    <span class="lang-ko">도구와 방법</span>
  </p>
  <h1 class="animate d2">Tools</h1>
  <p class="hero-desc animate d3">
    <span class="lang-en">Small helpers I use when preparing classes and research, and notes on how I work. Everything on this site runs in your browser — nothing you paste is uploaded.</span>
    <span class="lang-ko">수업과 연구를 준비할 때 쓰는 작은 도구들과 작업 방법 정리입니다. 이 사이트의 도구는 모두 브라우저에서 실행되며, 붙여넣은 내용은 업로드되지 않습니다.</span>
  </p>
</header>

<section class="pol-section">
  <div class="section-heading animate d3">
    <span class="section-label-sm"><span class="lang-en">On this site</span><span class="lang-ko">이 사이트의 도구</span></span>
    <span class="section-line-sm"></span>
  </div>
  <div class="policy-grid animate d4">
    <a class="pol-card" href="{{ '/tools/linebreaks/' | relative_url }}">
      <div class="pol-card-body">
        <span class="pol-code">TOOL &mdash; 01</span>
        <div class="pol-card-title"><span class="lang-en">Line Break Remover</span><span class="lang-ko">줄바꿈 제거</span></div>
        <div class="pol-excerpt">
          <span class="lang-en">Paste text copied from a PDF or textbook and get clean paragraphs back — ready for an AI chat to summarize.</span>
          <span class="lang-ko">PDF나 교재에서 복사한 글을 깔끔한 문단으로 바꿔 줍니다 — AI 요약용으로 좋습니다.</span>
        </div>
        <div class="pol-card-footer"><span class="pol-updated">/tools/linebreaks</span><span class="pol-arrow">→</span></div>
      </div>
    </a>
  </div>
</section>

<section class="pol-section" id="methods">
  <div class="section-heading animate d3">
    <span class="section-label-sm"><span class="lang-en">My methods</span><span class="lang-ko">작업 방법</span></span>
    <span class="section-line-sm"></span>
  </div>
  {%- assign _methods = site.methods | sort: "updated" | reverse | sort: "order", "last" -%}
  {%- if _methods.size > 0 %}
  <div class="policy-grid animate d4">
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

<section class="pol-section">
  <div class="section-heading animate d3">
    <span class="section-label-sm"><span class="lang-en">Elsewhere</span><span class="lang-ko">외부 사이트</span></span>
    <span class="section-line-sm"></span>
  </div>
  <div class="policy-grid animate d4">
    <a class="pol-card" href="https://sci.aaron.kr/" target="_blank" rel="noopener">
      <div class="pol-card-body">
        <span class="pol-code">sci.aaron.kr &#x2197;</span>
        <div class="pol-card-title">Scientia AI</div>
        <div class="pol-excerpt">
          <span class="lang-en">Research tools: a running stream of new papers and a reading list for the topics my research courses follow.</span>
          <span class="lang-ko">연구 도구: 연구 수업에서 다루는 주제의 새 논문 소식과 읽기 목록.</span>
        </div>
        <div class="pol-card-footer"><span class="pol-updated lang-en">Research tools</span><span class="pol-updated lang-ko">연구 도구</span><span class="pol-arrow">↗</span></div>
      </div>
    </a>
    <a class="pol-card" href="https://ainedu.org/" target="_blank" rel="noopener">
      <div class="pol-card-body">
        <span class="pol-code">ainedu.org &#x2197;</span>
        <div class="pol-card-title">ainedu.org</div>
        <div class="pol-excerpt">
          <span class="lang-en">Free tools and plain guidance for teachers and students who want AI to support learning, not replace it.</span>
          <span class="lang-ko">학습을 돕는 AI: AI가 배움을 대신하지 않고 돕기를 바라는 교사와 학생을 위한 무료 도구와 안내.</span>
        </div>
        <div class="pol-card-footer"><span class="pol-updated lang-en">AI for learning</span><span class="pol-updated lang-ko">학습을 돕는 AI</span><span class="pol-arrow">↗</span></div>
      </div>
    </a>
  </div>
</section>
</div>
