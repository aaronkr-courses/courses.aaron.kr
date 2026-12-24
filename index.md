---
layout: default
title: Teaching & Courses
description: Computer Science and Engineering courses taught by Prof. Aaron Snowberger at various Korean universities. Find schedules, textbooks, assignments, and policies for all active courses.
permalink: /
---

<div class="wrap">

  <header class="home-hero" data-waves>
    {% include today_pill.html %}

    <div class="eyebrow">Prof. Aaron Snowberger</div>
    <h1 class="animate d2">Teaching &amp;<br><em>Courses</em></h1>
    <p class="hero-desc animate d3">
      <span class="lang-en">Computer Science &amp; Engineering courses taught at various Korean universities.
      Find schedules, textbooks, assignments, and policies for all active courses.</span>
      <span class="lang-ko">한국 다양한 대학에서 가르치는 컴퓨터 공학 강좌입니다.
      현재 강좌의 강의 일정, 교재, 과제, 규정을 확인하세요.</span>
    </p>

    <div class="stats-bar animate d4">
      {%- assign visible_courses = site.courses | where_exp: "c", "c.upcoming != true" | where_exp: "c", "c.canceled != true" -%}
      {%- assign active_courses = visible_courses | where_exp: "c", "c.now" -%}
      {%- assign total_courses  = visible_courses | size -%}
      {%- comment -%} Count unique universities (by uni abbr — excludes high school / online) {%- endcomment -%}
      {%- assign _seen_unis = "" -%}
      {%- assign _all_uni_count = 0 -%}
      {%- for c in visible_courses -%}
        {%- if c.uni -%}
          {%- unless _seen_unis contains c.uni -%}
            {%- assign _all_uni_count = _all_uni_count | plus: 1 -%}
            {%- assign _seen_unis = _seen_unis | append: "," | append: c.uni -%}
          {%- endunless -%}
        {%- endif -%}
      {%- endfor -%}
      <div class="stat">
        <div class="stat-num">{{ _all_uni_count }}</div>
        <div class="stat-label"><span class="lang-en">Universities</span><span class="lang-ko">대학교</span></div>
      </div>
      <div class="stat">
        <div class="stat-num">{{ total_courses }}</div>
        <div class="stat-label"><span class="lang-en">Total Courses</span><span class="lang-ko">총 강좌</span></div>
      </div>
      <div class="stat">
        <div class="stat-num"{% if site.data.github.private_repos %} title="{{ site.data.github.public_repos_formatted }} public · {{ site.data.github.private_repos_formatted }} private"{% endif %}>{{ site.data.github.total_repos_formatted }}</div>
        <div class="stat-label">
          <span class="lang-en">Student Repositories</span>
          <span class="lang-ko">학생 레포지토리</span>
        </div>
      </div>
      <div class="stat">
        <div class="stat-num">2006</div>
        <div class="stat-label"><span class="lang-en">Teaching Since</span><span class="lang-ko">첫 강의</span></div>
      </div>
    </div>

    <!-- Profile links -->
    <div class="profile-links animate d4">
      <a href="https://aaron.kr" class="profile-link" target="_blank"><span class="pl-icon">🌐</span> aaron.kr</a>
      <a href="https://pailab.io" class="profile-link" target="_blank"><span class="pl-icon">🔬</span> PAI Lab</a>
      {%- if site.github_username -%}
      <a href="https://github.com/{{ site.github_username }}" class="profile-link" target="_blank"><span class="pl-icon">⌨</span> GitHub</a>
      {%- endif -%}
      {%- if site.linkedin_username -%}
      <a href="https://linkedin.com/in/{{ site.linkedin_username }}" class="profile-link" target="_blank"><span class="pl-icon">💼</span> LinkedIn</a>
      {%- endif -%} 
      {%- if site.orcid_id -%}
      <a href="https://orcid.org/{{ site.orcid_id }}" class="profile-link" target="_blank"><span class="pl-icon">🆔</span> ORCID</a>
      {%- endif -%}
      {%- if site.scholar_userid -%}
      <a href="https://scholar.google.com/citations?user={{ site.scholar_userid }}" class="profile-link" target="_blank"><span class="pl-icon">🎓</span> Google Scholar</a>
      {%- endif -%}     
    </div>
  <div class="hero-wave-ctrl">
    <button class="wave-btn ctrl-btn" aria-label="Toggle wave animation" aria-pressed="true">🌊</button>
  </div>
  </header>
<div id="final-outer">
{%- assign _fn_list = site.courses | where_exp: "c", "c.now" | where_exp: "c", "c.upcoming != true" | where_exp: "c", "c.canceled != true" -%}
{%- include final_notice.html courses=_fn_list home=true -%}
</div>

  <!-- ── Fall 2026 — Current Courses by University ───────────────────── -->
  <div class="semester-section animate d4">
    <div class="section-top">
      <div class="section-heading-row">
        <span class="section-label">
          <span class="lang-en">Fall 2026 — Courses</span>
          <span class="lang-ko">2026년 2학기 — 강좌</span>
        </span>
        <span class="section-line"></span>
      </div>
      <div class="section-actions">
        <button class="thumb-toggle" id="thumb-toggle" aria-label="Toggle course thumbnail images" aria-pressed="false">
          <span class="t-icon">⊞</span>
          <span class="lang-en">Thumbnails</span><span class="lang-ko">썸네일</span>
        </button>
      </div>
    </div>

    <div class="study-tips-bar">
      <a href="{{ '/resources/how-to-get-an-a' | relative_url }}" class="stb-link stb-primary">
        <span class="stb-icon">🎯</span>
        <span class="lang-en">How to Get an A in My Courses</span>
        <span class="lang-ko">내 강좌에서 A를 받는 방법</span>
      </a>
      <span id="grade-policy-cta" class="stb-link stb-secondary" style="display:none">
        <span class="stb-sep">·</span>
        <a href="{{ '/policies/grades' | relative_url }}">
          <span class="lang-en">Grade Change Policy</span>
          <span class="lang-ko">성적 변경 정책</span>
        </a>
      </span>
    </div>
    <script>
    // Show grade-policy CTA only during complaint seasons:
    // June 12 – July 15 (post spring grades) and Dec 12 – Jan 15 (post fall grades)
    (function(){
      var m = new Date().getMonth() + 1, d = new Date().getDate();
      var show = (m === 6 && d >= 12) || (m === 7 && d <= 15)
              || (m === 12 && d >= 12) || (m === 1 && d <= 15);
      if (show) {
        var el = document.getElementById('grade-policy-cta');
        if (el) el.style.display = 'inline-flex';
      }
    })();
    </script>

    <div id="thumb-section">
      {%- assign current_courses = site.courses | where_exp: "c", "c.now" | where_exp: "c", "c.upcoming != true" | where_exp: "c", "c.canceled != true" -%}

      {%- comment -%}
        University groups in teaching-day order — driven by _data/office_hours.yml
        (single source of truth shared with the Office Hours page + Today Pill).
        Do NOT hardcode university/day arrays here; edit that file instead.
      {%- endcomment -%}
      {%- assign _dn    = "_,Monday,Tuesday,Wednesday,Thursday,Friday" | split: "," -%}
      {%- assign _dn_ko = "_,월요일,화요일,수요일,목요일,금요일" | split: "," -%}
      {%- assign _sched = site.data.office_hours.schedule | sort: "display_day" -%}

      {%- for entry in _sched -%}
        {%- assign _u = nil -%}
        {%- for cand in site.data.universities -%}
          {%- if cand.abbr == entry.uni -%}{%- assign _u = cand -%}{%- endif -%}
        {%- endfor -%}
        {%- if _u -%}
        {%- assign uni = _u.name_ko -%}
        {%- assign uni_courses = current_courses | where_exp: "c", "c.description contains uni" | sort: "importance" -%}
        {%- if uni_courses.size > 0 -%}
        {%- assign _days_en = "" -%}
        {%- assign _days_ko = "" -%}
        {%- for dnum in entry.days -%}
          {%- assign _days_en = _days_en | append: _dn[dnum] -%}
          {%- assign _days_ko = _days_ko | append: _dn_ko[dnum] -%}
          {%- unless forloop.last -%}
            {%- assign _days_en = _days_en | append: " &amp; " -%}
            {%- assign _days_ko = _days_ko | append: " · " -%}
          {%- endunless -%}
        {%- endfor -%}
        <div class="uni-group">
          <div class="uni-group-header">
            {%- if _u.logo -%}
            <img src="{{ _u.logo }}" class="uni-group-logo" alt="{{ _u.abbr | upcase }}" />
            {%- else -%}
            <span class="uni-abbr">{{ _u.abbr | upcase }}</span>
            {%- endif -%}
            <span class="uni-group-name">
              <span class="lang-en">{{ _u.name }}</span>
              <span class="lang-ko">{{ uni }}</span>
            </span>
            <span class="uni-group-day">
              <span class="lang-en">{{ _days_en }}</span>
              <span class="lang-ko">{{ _days_ko }}</span>
            </span>
          </div>
          <div class="course-grid">
            {%- for course in uni_courses -%}
              {% include course_card.html course=course %}
            {%- endfor -%}
          </div>
        </div>
        {%- endif -%}
        {%- endif -%}
      {%- endfor -%}

      {%- comment -%}
        Winter intensive (계절학기) courses don't belong to a weekday office-hours slot
        (see _data/office_hours.yml), so they're never picked up by the loop above.
        Give them their own group instead of hiding them from the homepage.
      {%- endcomment -%}
      {%- assign intensive_courses = current_courses | where_exp: "c", "c.intensive" -%}
      {%- if intensive_courses.size > 0 -%}
      <div class="uni-group intensive-group">
        <div class="uni-group-header">
          <span class="uni-abbr">❄</span>
          <span class="uni-group-name">
            <span class="lang-en">Winter Intensive Sessions</span>
            <span class="lang-ko">계절학기</span>
          </span>
        </div>
        <div class="course-grid">
          {%- for course in intensive_courses -%}
            {% include course_card.html course=course %}
          {%- endfor -%}
        </div>
      </div>
      {%- endif -%}
    </div>
  </div>

  <!-- ── Archive link ──────────────────────────────────────────────────── -->
  <div style="text-align:center;">
    <a href="{{ '/archive' | relative_url }}" class="back-btn" style="display:inline-flex;">
      <span class="lang-en">View All Courses (Archive) →</span>
      <span class="lang-ko">전체 강좌 보기 (아카이브) →</span>
    </a>
  </div>

<div id="announce-outer">
{%- if site.data.announcements.size > 0 -%}
<div class="announce-section">
  <div class="section-top">
    <div class="section-heading-row">
      <span class="section-label">
        <span class="lang-en">Announcements</span>
        <span class="lang-ko">공지사항</span>
      </span>
      <span class="section-line"></span>
    </div>
  </div>
  <ul class="announce-list">
    {%- for ann in site.data.announcements -%}
    <a class="announce-item" href="{{ ann.url | default: '#' }}">
      <span class="ann-dot {{ ann.type | default: 'info' }}"></span>
      <div class="ann-body">
        <div class="ann-title">{%- if ann.title_ko -%}<span class="lang-en">{{ ann.title }}</span><span class="lang-ko">{{ ann.title_ko }}</span>{%- else -%}{{ ann.title }}{%- endif -%}</div>
        {%- if ann.body or ann.body_ko -%}<div class="ann-desc">{%- if ann.body_ko -%}<span class="lang-en">{{ ann.body }}</span><span class="lang-ko">{{ ann.body_ko }}</span>{%- else -%}{{ ann.body }}{%- endif -%}</div>{%- endif -%}
      </div>
      <div class="ann-meta">
        <span class="ann-date">{{ ann.date | date: '%-d %b' }}</span>
        {%- if ann.badge -%}<span class="ann-badge {{ ann.badge_type | default: 'admin' }}">{{ ann.badge }}</span>{%- endif -%}
        <span class="ann-arrow">→</span>
      </div>
    </a>
    {%- endfor -%}
  </ul>
</div>
{%- endif -%}
</div>

  <!-- ── Research CTA ────────────────────────────────────────────────────── -->
  <div class="cta-card animate d5" style="margin:52px 0;">
    <div class="cta-content">
      <div class="rc-eyebrow">
        <span class="lang-en">Research / PAI Lab</span>
        <span class="lang-ko">연구 / PAI 연구소</span>
      </div>
      <h3 class="rc-title">
        <span class="lang-en">Looking for <em>Research?</em></span>
        <span class="lang-ko"><em>연구 보조원</em>을 찾습니다</span>
      </h3>
      <p class="rc-desc">
        <span class="lang-en">Interested in computer vision, NLP, or applied machine learning?
        The PAI Lab is accepting undergraduate and graduate research assistants for 2026.</span>
        <span class="lang-ko">컴퓨터 비전, 자연어 처리 또는 응용 머신러닝에 관심 있으신가요?
        PAI 연구소에서 2026년도 학부 및 대학원 연구 보조원을 모집합니다.</span>
      </p>
      <div class="rc-tags">
        <span class="rc-tag">Computer Vision</span>
        <span class="rc-tag">NLP</span>
        <span class="rc-tag">Signal Processing</span>
        <span class="rc-tag">Image Processing</span>
        <span class="rc-tag">Machine Learning</span>
      </div>
      <a href="https://pailab.io" class="cta-btn" target="_blank">
        <span class="lang-en">Visit PAI Lab →</span>
        <span class="lang-ko">PAI 연구소 →</span>
      </a>
    </div>
    <div class="cta-image" style="background: url('https://media.easy-peasy.ai/b7440f19-21c7-4f2e-9eed-2289644e4210/6e6e1942-ecfa-4fe4-b884-bb4555579ea8_medium.webp') center / cover no-repeat;">
      <div class="sched-extra">Img: <a href="https://easy-peasy.ai/ai-image-generator/images/arduino-electronic-monitoring-system-blueprint">Easy-Peasy.ai</a></div>
    </div>
  </div>

  <!-- ── Recent Lab Notes ─────────────────────────────────────────────── -->
  <div class="lab-notes-section animate d5">
    <div class="section-top" style="margin-bottom:14px;">
      <div class="section-heading-row">
        <span class="section-label">
          <span class="lang-en">Recent Lab Notes</span>
          <span class="lang-ko">최근 연구 노트</span>
        </span>
        <span class="section-line"></span>
      </div>
      <div class="section-actions">
        <a href="https://pailab.io" class="back-btn" target="_blank">
          <span class="lang-en">All Notes →</span>
          <span class="lang-ko">전체 보기 →</span>
        </a>
      </div>
    </div>
    {%- comment -%}
      Static rows below are a pre-JS fallback ONLY (shown briefly before fetch
      completes, or if fetch fails/JS is blocked) — do NOT hand-update these
      when publishing a new note. The list is replaced at runtime by the
      script below, which fetches https://www.pailab.io/notes.json (built
      dynamically from pailab's `notes` content collection — see
      src/pages/notes.json.ts in the pailab repo). Publishing a new note
      there updates this section automatically on next page load, no edits
      needed here. See CLAUDE.md "Lab Notes data source" for details.
    {%- endcomment -%}
    <div class="lab-note-list" id="lab-note-list">
      <a class="lab-note-row" href="https://pailab.io/notes/2025/what-is-physical-ai/" target="_blank">
        <span class="lnr-date">Mar 2025</span>
        <span class="lnr-tag">Physical AI</span>
        <span class="lnr-title">What is Physical AI? A working definition for educators</span>
        <span class="lnr-arrow">→</span>
      </a>
      <a class="lab-note-row" href="https://pailab.io/notes/2025/edge-ai/arduino-to-ros2/" target="_blank">
        <span class="lnr-date">2025</span>
        <span class="lnr-tag">Robotics</span>
        <span class="lnr-title">From Arduino to ROS2: a practical path for undergraduates</span>
        <span class="lnr-arrow">→</span>
      </a>
      <a class="lab-note-row" href="https://pailab.io/notes/2025/edge-ai/tinyml-apple-silicon/" target="_blank">
        <span class="lnr-date">2025</span>
        <span class="lnr-tag">TinyML</span>
        <span class="lnr-title">TinyML on Apple Silicon: edge model deployment for research</span>
        <span class="lnr-arrow">→</span>
      </a>
      <a class="lab-note-row" href="https://pailab.io/notes/" target="_blank">
        <span class="lnr-date"></span>
        <span class="lnr-tag">All</span>
        <span class="lnr-title">View all lab notes on pailab.io →</span>
        <span class="lnr-arrow"></span>
      </a>
    </div>
  </div>
  <script>
  (function() {
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    function fmtDate(iso) {
      var p = iso.split('-');
      return months[parseInt(p[1], 10) - 1] + ' ' + p[0];
    }
    // Query the apex-domain-redirect target directly (pailab.io redirects to
    // www.pailab.io) to avoid a needless cross-origin redirect hop on fetch.
    fetch('https://www.pailab.io/notes.json')
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(d) {
        if (!d.notes || !d.notes.length) return;
        var list = document.getElementById('lab-note-list');
        if (!list) return;
        list.innerHTML = d.notes.slice(0, 4).map(function(n) {
          return '<a class="lab-note-row" href="https://pailab.io' + n.url + '" target="_blank">' +
            '<span class="lnr-date">' + fmtDate(n.date) + '</span>' +
            '<span class="lnr-tag">' + (n.tag || '') + '</span>' +
            '<span class="lnr-title">' + n.title + '</span>' +
            '<span class="lnr-arrow">→</span>' +
          '</a>';
        }).join('');
      })
      .catch(function() {});
  })();
  </script>

</div><!-- /.wrap -->

{% include today_pill_js.html %}
<script>
// ── Today pill ────────────────────────────────────────────────────────────────
TodayPill.updatePill();

// ── Thumbnail toggle ──────────────────────────────────────────────────────────
const _tt = document.getElementById('thumb-toggle');
if (_tt) {
  const _sec = document.getElementById('thumb-section');
  if (Prefs.thumbs()) {
    _sec.classList.add('thumbs-active');
    _tt.classList.add('active');
    _tt.setAttribute('aria-pressed', 'true');
    const _ic0 = _tt.querySelector('.t-icon');
    if (_ic0) _ic0.textContent = '⊟';
  }
  _tt.addEventListener('click', () => {
    const a = _sec.classList.toggle('thumbs-active');
    _tt.classList.toggle('active', a);
    _tt.setAttribute('aria-pressed', a ? 'true' : 'false');
    const ic = _tt.querySelector('.t-icon');
    if (ic) ic.textContent = a ? '⊟' : '⊞';
    Prefs.save('thumbs', a ? '1' : '0');
  });
}
</script>
