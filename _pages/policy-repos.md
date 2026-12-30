---
layout: policy
title: Repository Structure Policy
description: The standard folder layout for every GitHub repository in Prof. Aaron Snowberger's courses (code, exercises, reports, midterm, final), plus README, .gitignore and commit rules.
permalink: /policies/repos/
pol_num: "10"
pol_title_en: "Repository<br><em>Structure</em>"
pol_title_ko: "저장소<br><em>구조</em>"
pol_effective_en: "March 2027"
pol_effective_ko: "2027년 3월"
pol_updated_en: "December 2026"
pol_updated_ko: "2026년 12월"
pol_applies_en: "Courses that use GitHub"
pol_applies_ko: "GitHub을 사용하는 강좌"
glance: repos
sections:
  - { id: overview, en: Overview,          ko: 개요 }
  - { id: layout,   en: The Layout,        ko: 폴더 구조 }
  - { id: rules,    en: Rules,             ko: 규칙 }
  - { id: teams,    en: Team Projects,     ko: 팀 프로젝트 }
related:
  - code: "POL — 09"
    href: /policies/naming
    en_title: "Naming"
    ko_title: "이름 규칙"
    en_desc: "Files and accounts named so I can find you."
    ko_desc: "누구의 것인지 알 수 있는 파일·계정 이름."
  - code: "POL — 03"
    href: /policies/assignments
    en_title: "Assignments &amp; Practice"
    ko_title: "과제 및 실습"
    en_desc: "Submission rules and grading."
    ko_desc: "제출 규정 및 채점."
  - code: "POL — 01"
    href: /policies/ai
    en_title: "AI &amp; ChatGPT Use"
    ko_title: "AI 사용 정책"
    en_desc: "Permitted use and disclosure."
    ko_desc: "허용 범위와 공개 의무."
---

<div class="pol-content-section" id="overview">
  <h2><span class="lang-en">Overview</span><span class="lang-ko">개요</span></h2>
  <p>
    <span class="lang-en">Every course that uses GitHub uses the same folders. You always know where to put a file, and I can find your midterm or your report in any repository without searching.</span>
    <span class="lang-ko">GitHub을 사용하는 모든 강좌는 같은 폴더 구조를 씁니다. 파일을 어디에 둘지 항상 알 수 있고, 저는 어느 저장소에서든 중간고사나 보고서를 찾지 않고도 바로 볼 수 있습니다.</span>
  </p>
  <div class="pol-highlight">
    <strong><span class="lang-en">Bottom line:</span><span class="lang-ko">핵심:</span></strong>
    <span class="lang-en"> <code>README.md</code> at the top; code in <code>code/</code>, weekly work in <code>exercises/</code>, reports and slides in <code>reports/</code>, tests in <code>midterm/</code> and <code>final/</code>.</span>
    <span class="lang-ko"> 맨 위에 <code>README.md</code>, 코드는 <code>code/</code>, 주차별 과제는 <code>exercises/</code>, 보고서와 발표 자료는 <code>reports/</code>, 시험은 <code>midterm/</code>과 <code>final/</code>에 둡니다.</span>
  </div>
</div>

<div class="pol-content-section" id="layout">
  <h2><span class="lang-en">The Layout</span><span class="lang-ko">폴더 구조</span></h2>
<pre><code>your-repo/
├── README.md        name, student number, course, what is here, how to run it
├── AI_LOG.md        AI use, when the course asks for it
├── .gitignore
├── code/            all source code (project code, programs, notebooks)
├── exercises/       weekly and written work, one folder per assignment
│   ├── HW01/
│   └── HW02/
├── reports/         reports, papers, slides (PDF, plus the .pptx/.docx source)
├── midterm/         everything for the midterm
├── final/           everything for the final
└── assets/          images and figures used in the README or reports
</code></pre>
  <p>
    <span class="lang-en">Create a folder when you first need it; GitHub does not keep empty folders. Name the assignment folders with the code from the assignment post (<code>HW03</code>, <code>Lab05</code>, <code>Week07</code>). A course page may add a folder of its own; it will say so.</span>
    <span class="lang-ko">폴더는 처음 필요할 때 만듭니다. GitHub은 빈 폴더를 저장하지 않습니다. 과제 폴더 이름은 과제 공지의 코드(<code>HW03</code>, <code>Lab05</code>, <code>Week07</code>)를 씁니다. 강좌에 따라 폴더가 추가될 수 있으며, 그 경우 강좌 페이지에 안내합니다.</span>
  </p>
</div>

<div class="pol-content-section" id="rules">
  <h2><span class="lang-en">Rules</span><span class="lang-ko">규칙</span></h2>
  <ul class="pol-rule-list">
    <li>
      <span class="pol-rule-num">01</span>
      <span><span class="lang-en"><strong>README.md</strong> starts with your name, student number and course, then says what the repository holds and how to run the code.</span><span class="lang-ko"><strong>README.md</strong>는 이름, 학번, 강좌명으로 시작하고, 저장소에 무엇이 있는지와 코드 실행 방법을 적습니다.</span></span>
    </li>
    <li>
      <span class="pol-rule-num">02</span>
      <span><span class="lang-en"><strong>File names inside the repository:</strong> lowercase, hyphens, no spaces or Korean letters in code files (<code>ohms-law.py</code>, <code>bode-plot.ipynb</code>). The 학번 prefix of the <a href="{{ '/policies/naming' | relative_url }}">Naming Policy</a> is not needed here: the repository already says whose it is.</span><span class="lang-ko"><strong>저장소 안의 파일 이름:</strong> 소문자와 하이픈을 쓰고, 코드 파일 이름에는 띄어쓰기와 한글을 쓰지 않습니다(<code>ohms-law.py</code>, <code>bode-plot.ipynb</code>). <a href="{{ '/policies/naming' | relative_url }}">이름 규칙</a>의 학번 접두어는 필요 없습니다. 저장소가 이미 누구의 것인지 보여 줍니다.</span></span>
    </li>
    <li>
      <span class="pol-rule-num">03</span>
      <span><span class="lang-en"><strong>.gitignore:</strong> never commit <code>node_modules/</code>, <code>venv/</code>, <code>__pycache__/</code>, build folders (<code>Debug/</code>, <code>bin/</code>, <code>dist/</code>) or data files over 50 MB. Link to large data instead.</span><span class="lang-ko"><strong>.gitignore:</strong> <code>node_modules/</code>, <code>venv/</code>, <code>__pycache__/</code>, 빌드 폴더(<code>Debug/</code>, <code>bin/</code>, <code>dist/</code>), 50MB가 넘는 데이터 파일은 올리지 않습니다. 큰 데이터는 링크로 남깁니다.</span></span>
    </li>
    <li>
      <span class="pol-rule-num">04</span>
      <span><span class="lang-en"><strong>No secrets:</strong> no passwords, API keys, <code>.env</code> or <code>credentials.json</code>. A key pushed once stays in the history; if it happens, revoke the key and tell me.</span><span class="lang-ko"><strong>비밀 정보 금지:</strong> 비밀번호, API 키, <code>.env</code>, <code>credentials.json</code>은 올리지 않습니다. 한 번 올린 키는 기록에 남습니다. 실수로 올렸다면 키를 폐기하고 알려 주세요.</span></span>
    </li>
    <li>
      <span class="pol-rule-num">05</span>
      <span><span class="lang-en"><strong>Commit as you work</strong>, with messages that say what changed (<code>add nodal analysis for Fig. 3.4</code>, not <code>update</code>). One large commit the night before the deadline is not a record of your work.</span><span class="lang-ko"><strong>작업하면서 커밋하고</strong>, 무엇을 바꿨는지 메시지에 적습니다(<code>update</code>가 아니라 <code>add nodal analysis for Fig. 3.4</code>). 마감 전날 한 번에 올린 커밋은 작업 기록이 되지 않습니다.</span></span>
    </li>
    <li>
      <span class="pol-rule-num">06</span>
      <span><span class="lang-en"><strong>Reports and slides</strong> go in <code>reports/</code> as PDF, with the source file beside it.</span><span class="lang-ko"><strong>보고서와 발표 자료</strong>는 <code>reports/</code>에 PDF로 두고, 원본 파일을 함께 둡니다.</span></span>
    </li>
  </ul>
</div>

<div class="pol-content-section" id="teams">
  <h2><span class="lang-en">Team Projects</span><span class="lang-ko">팀 프로젝트</span></h2>
  <p>
    <span class="lang-en">One repository per team, with the same layout. The README lists every member with their student number and GitHub account. Each member commits their own work from their own account: contributions are read from the commit history (see the <a href="{{ '/policies/collaboration' | relative_url }}">Collaboration Policy</a>).</span>
    <span class="lang-ko">팀마다 저장소 하나를 같은 구조로 씁니다. README에 모든 팀원의 이름, 학번, GitHub 계정을 적습니다. 각자 자기 계정으로 자기 작업을 커밋합니다. 기여도는 커밋 기록으로 확인합니다(<a href="{{ '/policies/collaboration' | relative_url }}">협업 정책</a> 참고).</span>
  </p>
</div>
