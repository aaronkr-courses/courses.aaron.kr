---
layout: default
title: Teacher AI Kit
description: A weekly workload calculator, reusable AI prompt files and made-up practice data for elementary teachers. Runs in your browser; nothing is uploaded.
permalink: /tools/teacher-kit/
---

<div class="wrap tk">
<header class="page-header lb-header">
  <p class="eyebrow animate d1"><a href="{{ '/tools/#teach' | relative_url }}"><span class="lang-en">Tools</span><span class="lang-ko">도구</span></a></p>
  <h1 class="animate d2"><span class="lang-en">Teacher AI <em>Kit</em></span><span class="lang-ko">교사 AI <em>자료실</em></span></h1>
  <p class="hero-desc animate d3">
    <span class="lang-en">Made for the GNUE winter class, free for any teacher: see where your week goes, then use one prompt file to win some of it back.</span>
    <span class="lang-ko">광주교대 겨울 강좌를 위해 만들었습니다. 선생님이라면 누구나 쓸 수 있습니다. 한 주의 시간이 어디로 가는지 보고, 프롬프트 파일 하나로 시간을 되찾아 보세요.</span>
  </p>
  <p class="tk-rule"><strong><span class="lang-en">One rule:</span><span class="lang-ko">규칙 하나:</span></strong>
    <span class="lang-en">never put a real student's name, photo, grades or counseling notes into an AI tool. Changing the name to a code is not enough.</span>
    <span class="lang-ko">학생의 실명, 사진, 성적, 상담 내용은 AI 도구에 넣지 않습니다. 이름을 코드로 바꾸는 것만으로는 충분하지 않습니다.</span></p>
</header>

<section class="tk-sec" id="time">
  <h2><span class="lang-en">1. Time audit</span><span class="lang-ko">1. 업무 시간 점검</span></h2>
  <p><span class="lang-en">List one normal week of work outside lessons, in minutes. ★ AI could help · △ with care (privacy and your own review) · ✗ never goes into AI. The numbers below are made up: change them to yours. Everything stays in this browser.</span>
  <span class="lang-ko">평범한 한 주 동안 수업 외에 하는 일을 분 단위로 쓰세요. ★ AI가 도울 수 있는 일 · △ 조심해서 쓸 일(개인정보 보호와 교사 검토) · ✗ 절대 AI에 넣지 않을 일. 아래 숫자는 가상의 예시입니다. 내 숫자로 바꾸세요. 입력한 내용은 이 브라우저에만 저장됩니다.</span></p>
  <div class="tk-scroll"><table class="tk-table">
    <thead><tr>
      <th><span class="lang-en">Task</span><span class="lang-ko">업무</span></th>
      <th><span class="lang-en">Now (min)</span><span class="lang-ko">지금 (분)</span></th>
      <th>★ △ ✗</th>
      <th><span class="lang-en">With AI (min)</span><span class="lang-ko">AI 활용 후 (분)</span></th>
      <th></th>
    </tr></thead>
    <tbody id="tk-rows"></tbody>
  </table></div>
  <p class="tk-total" id="tk-total" aria-live="polite"></p>
  <p class="tk-btns">
    <button type="button" class="lb-btn" id="tk-add">+ <span class="lang-en">Add a task</span><span class="lang-ko">업무 추가</span></button>
    <button type="button" class="lb-btn" id="tk-empty"><span class="lang-en">Clear the examples</span><span class="lang-ko">예시 지우기</span></button>
    <button type="button" class="lb-btn lb-primary" id="tk-copy"><span class="lang-en">Copy my result</span><span class="lang-ko">결과 복사하기</span></button>
  </p>
  <p class="tk-note"><span class="lang-en">“With AI” is a guess until you try it. Count the time for writing the prompt and checking the answer too. Then paste your result into Google Classroom.</span>
  <span class="lang-ko">‘AI 활용 후’는 직접 해 보기 전에는 예상일 뿐입니다. 프롬프트를 쓰고 답을 확인하는 시간도 넣으세요. 복사한 결과는 Google Classroom에 붙여넣으면 됩니다.</span></p>
</section>

<section class="tk-sec" id="prompts">
  <h2><span class="lang-en">2. Prompts and worksheets</span><span class="lang-ko">2. 프롬프트와 기록지</span></h2>
  <p><span class="lang-en">Write it once, use it all year. Copy a prompt or download the file, fill in the input values, and paste it into ChatGPT, Gemini, Claude or 뤼튼. The files (.md) are plain text: open them in Notepad. The prompts are in Korean.</span>
  <span class="lang-ko">한 번 써 두고 일 년 내내 씁니다. 복사하거나 파일로 내려받아 입력값만 채운 뒤 ChatGPT, Gemini, Claude, 뤼튼에 붙여넣으세요. 파일(.md)은 일반 텍스트입니다. 메모장으로 열면 됩니다.</span></p>
  {%- assign _p = "student-growth-feedback|Growth feedback (Glow, Grow, Wondering)|학생 성장 피드백 (Glow · Grow · Wondering);school-notice|Letter home|가정통신문;reusable-prompt-template|Empty template with seven parts|빈 틀 (일곱 가지 구성 요소);chatbot-instructions|Chatbot instructions (Day 8)|챗봇 지침 틀 (8일차);king-sejong-simulation|Talk with King Sejong (Day 8)|세종대왕과 대화하기 (8일차);break-your-bot|Break your bot worksheet (Day 8)|내 챗봇 깨뜨리기 기록지 (8일차);web-app-prd|Small web app plan (Day 8)|작은 웹 앱 기획서 (8일차);class-ai-rules|Our class AI rules (Day 9)|우리 반 AI 사용 규칙 (9일차);privacy-check|AI tool privacy check (Day 10)|AI 도구 개인정보 점검표 (10일차);apps-script-guide|Apps Script lab guide (Day 11)|앱스 스크립트 실습 안내 (11일차);apps-script-quiz-code|Quiz maker code (Day 11)|퀴즈 만들기 코드 (11일차);apps-script-prompts|Apps Script prompts (Day 11)|앱스 스크립트 실습 프롬프트 (11일차)" | split: ";" -%}
  {%- for _i in _p -%}{%- assign _f = _i | split: "|" %}
  <details class="tk-prompt"{% if forloop.first %} open{% endif %}>
    <summary><span class="lang-en">{{ _f[1] }}</span><span class="lang-ko">{{ _f[2] }}</span></summary>
    <p class="tk-btns">
      <button type="button" class="lb-btn lb-primary" data-copy="{{ _f[0] }}"><span class="lang-en">Copy</span><span class="lang-ko">복사</span></button>
      <a class="lb-btn" href="{{ '/assets/prompts/' | append: _f[0] | append: '.md' | relative_url }}" download>⬇ .md</a>
    </p>
    <pre id="{{ _f[0] }}" data-src="{{ '/assets/prompts/' | append: _f[0] | append: '.md' | relative_url }}" tabindex="0"></pre>
  </details>
  {%- endfor %}
  <h3><span class="lang-en">Practice with made-up students</span><span class="lang-ko">가상 학생으로 연습하기</span></h3>
  <p><span class="lang-en">Three invented fourth-graders who watched plants grow. Open the file in Google Sheets or Excel, copy one row into the growth feedback prompt, and mark what the AI made up.</span>
  <span class="lang-ko">식물의 생장을 관찰한 가상의 4학년 학생 세 명입니다. Google Sheets나 Excel에서 열고, 한 줄을 학생 성장 피드백 프롬프트에 넣어 보세요. 그리고 AI가 지어낸 내용을 찾아 표시하세요.</span></p>
  <p class="tk-btns"><a class="lb-btn" href="{{ '/assets/prompts/practice-observations.csv' | relative_url }}" download>⬇ <span class="lang-en">Practice data (.csv)</span><span class="lang-ko">연습 데이터 (.csv)</span></a></p>
</section>

<section class="tk-sec" id="explore">
  <h2><span class="lang-en">3. Explore one tool</span><span class="lang-ko">3. 도구 하나 탐험하기</span></h2>
  <p><span class="lang-en">There is no need to try them all. Pick one, give it ten minutes, and answer:</span><span class="lang-ko">모두 써 볼 필요는 없습니다. 하나만 골라 10분 동안 써 보고 답해 보세요.</span></p>
  <ol>
    <li><span class="lang-en">Which problem in my class does it solve?</span><span class="lang-ko">우리 반의 어떤 문제를 해결하나요?</span></li>
    <li><span class="lang-en">What is the age limit, and do students have to log in?</span><span class="lang-ko">연령 제한은 몇 살인가요? 학생이 로그인해야 하나요?</span></li>
    <li><span class="lang-en">Could paper or a tool I already have do the same job?</span><span class="lang-ko">종이나 이미 쓰는 도구로도 할 수 있나요?</span></li>
  </ol>
  <p class="tk-btns">
    <a class="lb-btn" href="{{ '/tools/#teach' | relative_url }}"><span class="lang-en">AI tools for teachers</span><span class="lang-ko">교사를 위한 AI 도구</span> →</a>
    <a class="lb-btn" href="{{ '/tools/#ai-assist' | relative_url }}"><span class="lang-en">AI assistants compared</span><span class="lang-ko">AI 도우미 비교</span> →</a>
    <a class="lb-btn" href="https://aaron-kr.github.io/ainedu.org/first-steps/" target="_blank" rel="noopener"><span class="lang-en">First steps (ainedu.org)</span><span class="lang-ko">AI 첫걸음 (ainedu.org)</span> ↗</a>
  </p>
</section>
</div>

<script>
(function () {
  const $ = id => document.getElementById(id), KEY = 'teacher-kit-time-v1';
  const ko = () => document.documentElement.classList.contains('ko');
  const sample = [['학습지 제작',120,'★',50],['퀴즈 제작',60,'★',25],['가정통신문',40,'★',20],['과제 피드백',90,'△',60],['상담 기록',60,'✗',60],['개인정보 관리',30,'✗',30]];
  let rows;
  try { rows = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!Array.isArray(rows)) rows = sample.map(r => r.slice());
  const num = v => Math.max(0, Math.round(Number(v) || 0));
  const after = r => r[2] === '✗' ? num(r[1]) : num(r[3]);

  function totals() {
    const b = rows.reduce((s, r) => s + num(r[1]), 0), a = rows.reduce((s, r) => s + after(r), 0);
    return { b, a, d: b - a, p: b ? Math.round((b - a) / b * 100) : 0 };
  }
  function show() {
    const t = totals();
    $('tk-total').textContent = ko()
      ? `지금 ${t.b}분 → AI 활용 후 ${t.a}분 · 한 주에 ${t.d}분 (${t.p}%) ${t.d < 0 ? '늘어남' : '절약 (예상)'}`
      : `Now ${t.b} min → with AI ${t.a} min · ${t.d} min a week (${t.p}%) ${t.d < 0 ? 'change' : 'saved (estimate)'}`;
    try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch (e) {}
  }
  function draw() {
    const body = $('tk-rows'); body.textContent = '';
    rows.forEach((r, i) => {
      const tr = document.createElement('tr');
      const cell = el => { const td = document.createElement('td'); td.appendChild(el); tr.appendChild(td); return el; };
      const input = (k, type, label) => {
        const x = document.createElement('input'); x.type = type; x.value = r[k]; x.setAttribute('aria-label', label);
        if (type === 'number') { x.min = 0; x.step = 5; }
        x.addEventListener('input', () => { r[k] = type === 'number' ? num(x.value) : x.value; show(); });
        return x;
      };
      cell(input(0, 'text', '업무 / Task')); cell(input(1, 'number', '지금 (분) / Now'));
      const s = document.createElement('select'); s.setAttribute('aria-label', '분류 / Mark');
      ['★', '△', '✗'].forEach(m => { const o = document.createElement('option'); o.textContent = m; o.selected = m === r[2]; s.appendChild(o); });
      cell(s);
      const n = cell(input(3, 'number', 'AI 활용 후 (분) / With AI'));
      const lock = () => { n.disabled = r[2] === '✗'; n.value = after(r); };
      s.addEventListener('change', () => { r[2] = s.value; lock(); show(); }); lock();
      tr.children[1].firstChild.addEventListener('input', () => { if (r[2] === '✗') n.value = after(r); });
      const del = document.createElement('button'); del.type = 'button'; del.className = 'lb-btn'; del.textContent = '×';
      del.setAttribute('aria-label', '삭제 / Remove'); del.addEventListener('click', () => { rows.splice(i, 1); draw(); });
      cell(del); body.appendChild(tr);
    });
    show();
  }
  async function copy(btn, text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
    const old = btn.innerHTML; btn.textContent = ko() ? '복사됨 ✓' : 'Copied ✓'; setTimeout(() => { btn.innerHTML = old; }, 1500);
  }
  $('tk-add').addEventListener('click', () => { rows.push(['', 0, '★', 0]); draw(); $('tk-rows').lastChild.querySelector('input').focus(); });
  $('tk-empty').addEventListener('click', () => { rows = [['', 0, '★', 0], ['', 0, '★', 0], ['', 0, '✗', 0]]; draw(); });
  $('tk-copy').addEventListener('click', e => {
    const t = totals();
    copy(e.currentTarget, ['업무 시간 점검 (한 주)', ...rows.filter(r => r[0].trim()).map(r => `${r[2]} ${r[0].trim()}: ${num(r[1])}분 → ${after(r)}분`),
      `합계: ${t.b}분 → ${t.a}분 (예상 절약 ${t.d}분, ${t.p}%)`].join('\n'));
  });
  document.querySelectorAll('pre[data-src]').forEach(p => fetch(p.dataset.src).then(r => { if (!r.ok) throw 0; return r.text(); })
    .then(t => { p.textContent = t.trim(); }).catch(() => { p.textContent = ko() ? '파일을 불러오지 못했습니다. 위의 내려받기 버튼을 써 주세요.' : 'Could not load the file. Use the download button above.'; }));
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b, $(b.dataset.copy).textContent)));
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  draw();
})();
</script>
