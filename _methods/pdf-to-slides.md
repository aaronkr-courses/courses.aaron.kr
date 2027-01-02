---
title: "From a book to class slides"
title_ko: "책을 수업 슬라이드로"
summary: "How I turn books into a ChatGPT summary, then into Google Slides and a script with Claude Code."
summary_ko: "책을 ChatGPT로 정리하고, Claude Code로 Google Slides와 대본을 만드는 방법입니다."
updated: 2027-01-02
order: 1
---

<div class="lang-ko-block" markdown="1">

## 언제 쓰나요?

책 여러 권을 읽고 세 시간짜리 수업을 준비해야 할 때 씁니다. 슬라이드와 대본을 만드는 시간은 줄이고, 무엇을 가르칠지 정하는 일은 제가 합니다.

## 쓰는 도구

- **책**: 먼저 직접 읽습니다.
- **ChatGPT**: 읽은 장을 정리하고 수업 흐름을 의논합니다.
- **Claude Code**: PDF를 읽고 Google Slides와 대본을 만듭니다.
- **Google Slides, Google Docs**: 마지막에 제가 직접 고칩니다.

## 순서

1. **읽기.** 책을 읽고 꼭 가르칠 내용을 정합니다.
2. **요약하기.** ChatGPT와 수업의 부분, 활동, 시간을 의논하고 결과를 PDF로 저장합니다.
3. **틀 만들기.** 슬라이드 한 벌을 직접 꾸밉니다. 다음 수업부터는 그 파일을 복사해서 씁니다.
4. **슬라이드 만들기.** Claude Code에 PDF와 복사한 슬라이드를 주고 규칙을 알려 줍니다.
5. **대본 만들기.** 슬라이드마다 읽을 말, 질문, 걸리는 시간을 넣은 문서를 만듭니다. 수업할 때 두 번째 화면에 띄웁니다.
6. **확인하기.** 모든 슬라이드를 눈으로 봅니다. 사실, 날짜, 인용, 쪽수는 원문에서 찾습니다.
7. **내 이야기 넣기.** 제 경험, 사진, 직접 만든 도구를 넣습니다. AI가 대신할 수 없는 부분입니다.

## 그대로 써 볼 수 있는 프롬프트

```text
첨부한 PDF로 [대상]을 위한 [시간]분 수업 슬라이드를 만들어 주세요.
- 복사해 둔 슬라이드의 디자인을 그대로 쓰고, 그 파일 안에서 고쳐 주세요.
- 글머리표는 혼자 읽어도 이해되는 완전한 문장으로 써 주세요.
- PDF의 원래 그림을 쓰고, 빼거나 다시 만든 그림은 알려 주세요.
- 50분 수업과 10분 쉬는 시간에 맞추고, 활동과 질문을 넣어 주세요.
- 두 번째 화면에서 읽을 대본을 따로 만들어 주세요. 슬라이드 번호, 읽을 말, 질문, 시간을 넣어 주세요.
- PDF에서 틀렸거나 확인하지 못한 내용은 마지막에 목록으로 알려 주세요.
```

## 조심할 점

- 요약은 틀릴 수 있습니다. AI가 만든 요약을 다른 AI에 넣으면 틀린 내용도 그대로 넘어갑니다. 중요한 내용은 책과 공식 문서에서 다시 확인하세요.
- 학생의 이름, 성적, 과제는 절대 넣지 않습니다.
- 책의 복사본을 학생에게 나누어 주지 않습니다. 짧게 인용하고 출처를 씁니다.
- AI를 썼다는 사실을 학생에게 밝힙니다. 학생에게도 [같은 규칙](/policies/ai/)을 부탁하니까요.

Claude Code가 없어도 괜찮습니다. 2번까지 하고, 슬라이드는 Gemini나 Canva로 만들거나 직접 만들어도 됩니다.

</div>

<div class="lang-en-block" markdown="1">

## What it's for

Preparing a three-hour class from several books. It cuts the time spent on making slides and a script. Deciding what to teach is still my job.

## Tools I use

- **The books**: I read them first.
- **ChatGPT**: sums up the chapters and helps me plan the class.
- **Claude Code**: reads the PDF and builds the Google Slides and the script.
- **Google Slides and Docs**: where I make the final changes by hand.

## Steps

1. **Read.** Read the book and decide what has to be taught.
2. **Sum up.** Plan the parts, activities and timing with ChatGPT, then save the result as a PDF.
3. **Make one template.** Design one deck by hand. Copy it for every class after that.
4. **Build the slides.** Give Claude Code the PDF, the copied deck and the rules below.
5. **Build the script.** Make a document with what to say, questions and minutes for each slide. It goes on my second monitor.
6. **Check.** Look at every slide. Find facts, dates, quotes and page numbers in the original source.
7. **Add yourself.** Put in your own stories, photos and tools. AI can't do this part for you.

## A prompt to start with

```text
Use the attached PDF to make slides for a [minutes]-minute class for [audience].
- Keep the design of the deck I copied, and edit inside that file.
- Write bullets as complete sentences that make sense without me.
- Use the original pictures in the PDF. Tell me which ones you left out or rebuilt.
- Fit 50-minute periods with 10-minute breaks. Include activities and questions.
- Make a separate script for my second monitor: slide number, what to say, questions, minutes.
- At the end, list anything in the PDF that is wrong or that you could not check.
```

## Be careful

- Summaries can be wrong. When one AI's summary goes into another AI, its mistakes go too. Check what matters in the book or the official document.
- Never include student names, grades or work.
- Don't hand out copies of the book. Quote briefly and cite the source.
- Tell students that you used AI. I ask them to follow [the same rule](/policies/ai/).

No Claude Code? Stop after step 2, then make the slides with Gemini, Canva or by hand.

</div>
