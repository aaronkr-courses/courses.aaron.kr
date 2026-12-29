---
layout: course
init: CBNU
title: Computer Architecture
subtitle: 컴퓨터구조
description: TBD • 2027년 1학기 • 충북대학교
uni: cbnu
img: assets/img/books/comp-arch.jpg
importance: 5
category: 2027-1
topic: Systems
now: No
data_file: 2027/cbnu_arch_lectures
upcoming: true

grading:
  attendance: 10
  homework: 30
  midterm: 30
  final: 30

information:
  - section: TBD
    time: 화 456 | Tue 12pm-3pm
    location: N5-305
    kakaotalk: 
    github: 

  - links: Resources

Main-Text:
  - text: "주교재"
    author: "Charles Fox"
    title: "<strong>Computer Architecture:</strong> From the Stone Age to the Quantum Age"
    publisher: "No Starch Press | 2024년"
    link: "https://www.oreilly.com/library/view/computer-architecture/9781098182175/"
    image: books/comp-arch.jpg

Supplementary:
  - text: "부교재 (한국어판)"
    author: "찰스 폭스 저/류광 역"
    title: >
      <strong>컴퓨터 아키텍처</strong>
    publisher: "제이펍 | 2025년 11월 06일"
    link: "https://www.yes24.com/product/goods/161959219"
    image: books/comp-arch-ko.jpg

  - text: "참고 도서"
    author: "Jonathan E. Steinhart"
    title: >
      <strong>The Secret Life of Programs</strong> (Korean ed. 2021)
    publisher: "No Starch Press | 2019년"
    link: "https://www.yes24.com/product/goods/70886796"
    image: books/secret-life.jpg

  - text: "참고 도서"
    author: "Michal Zalewski"
    title: >
      <strong>The Secret Life of Circuits</strong> (Parts IV–V)
    publisher: "No Starch Press | 2026년 10월"
    link: "https://nostarch.com/secret-life-of-circuits"
    image: books/secret-life-circuits.jpg
---

<img style="float: left; width: 150px; margin: 0 10px 10px 0;" src="/assets/img/books/comp-arch.jpg" alt="Computer Architecture Book" />

**교육목표:** 스위치와 논리 게이트에서 CPU, 메모리, 입출력, 병렬 하드웨어에 이르기까지 컴퓨터가 계층적으로 어떻게 설계되는지 이해하고, 소프트웨어가 하드웨어 위에서 실제로 실행되는 원리를 설명할 수 있는 능력을 기름
**주요내용:** 컴퓨터의 역사와 데이터 표현(2진수·16진수·부동소수점), 디지털 논리와 단순 기계(가산기·플립플롭·카운터), CPU 설계(인출·해독·실행), 파이프라이닝과 해저드, 입출력(버스·인터럽트·DMA), 메모리 계층과 캐시, 임베디드 시스템, CISC(x86)와 RISC(RISC-V) 비교, 병렬 아키텍처(멀티코어·GPU)와 미래의 아키텍처
**교수법·평가:** 개념 강의와 LogiSim 회로 실습, 손으로 푸는 문제(진법 변환, 캐시 적중·실패, 파이프라인 다이어그램), Arduino와 x86·RISC-V 어셈블리 실습, 주간 실습 과제와 중간·기말고사

**Course Objectives:** To understand how a computer is built in layers, from switches and logic gates up through the CPU, memory, I/O and parallel hardware, and to be able to explain how software actually runs on that hardware.
**Key Topics:** History of computing and data representation (binary, hexadecimal, floating point), digital logic and simple machines (adders, flip-flops, counters), CPU design (fetch, decode, execute), pipelining and hazards, input/output (buses, interrupts, DMA), the memory hierarchy and caches, embedded systems, CISC (x86) vs. RISC (RISC-V), and parallel (multicore, GPU) and future architectures.
**Course Methodology and Assessment:** Lectures are paired with LogiSim circuit labs, paper-and-pencil problems (number conversion, cache hits and misses, pipeline diagrams), and short Arduino and x86/RISC-V assembly exercises. Assessment is based on weekly lab assignments plus midterm and final exams.

**Related course:** [JBNU Digital Engineering 1](/courses/2027/jbnu-digital/) (2027-1) uses the same LogiSim labs for gates and adders, and continues into logic design and Physical AI labs on Arduino.

---
