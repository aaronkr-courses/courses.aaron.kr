---
layout: course
init: JBNU
title: Digital Engineering 1
subtitle: 디지털공학 1
description: 0000125524 • 2027년 1학기 • 전북대학교
uni: jbnu
img: assets/img/books/embedded-ai.jpg
importance: 3
category: 2027-1
data_file: 2027/jbnu_digital_lectures
upcoming: true

grading:
  attendance: 20
  midterm: 20
  final: 20
  homework: 20
  project: 20

information:
  - section: 0000125524
    time: TBA
    location: TBA
    kakaotalk:
    classroom:
    "📄 Syllabus":

Main-Text:
  - text: "주교재 (free online)"
    author: "Tony R. Kuphaldt et al."
    title: <strong>Lessons in Electric Circuits, Vol. IV — Digital</strong>
    publisher: "All About Circuits | free, CC BY"
    link: "https://www.allaboutcircuits.com/textbook/digital/"

Supplementary:
  - text: "부교재 (labs)"
    author: "David Such"
    title: <strong>Embedded AI</strong>&#58; Intelligence at the Deep Edge
    publisher: "No Starch Press | 2026년 10월"
    link: "https://nostarch.com/embedded-ai"
    image: books/embedded-ai.jpg

  - text: "부교재"
    author: "Michal Zalewski"
    title: <strong>The Secret Life of Circuits</strong> (Parts IV–V)
    publisher: "No Starch Press | 2026년 10월"
    link: "https://nostarch.com/secret-life-of-circuits"
    image: books/secret-life-circuits.jpg

  - text: "참고 (2026 text)"
    author: "Charles H. Roth Jr., Larry L. Kinney"
    title: <strong>Fundamentals of Logic Design</strong>, 7th Edition
    publisher: "Cengage Learning | 2013"
    link: "https://www.amazon.com/Fundamentals-Logic-Design-Charles-Roth/dp/1133628478/"
---

<img style="float: left; width: 150px; margin: 0 10px 10px 0;" src="/assets/img/books/embedded-ai.jpg" alt="Embedded AI textbook" />

**Digital Engineering 1: Logic Design for Physical AI**

Every intelligent device, from a phone to a robot arm, is built from the same few logic gates. This course covers the fundamentals of combinational logic design: number systems, Boolean algebra, minterm and maxterm expansions, Karnaugh maps, NAND/NOR circuits, adders, multiplexers, and decoders.

Each topic is practiced three ways:

- **On paper**, by solving problems by hand
- **In code**, writing short Python programs that build truth tables and check simplifications
- **In circuits**, building and testing gates in the free LogiSim simulator

Each week's lab then puts that logic to work on a real microcontroller, with projects adapted from *Embedded AI* (David Such, No Starch Press, 2026). Students set individual bits in an Arduino's registers, store a truth table as a lookup table, build a digital-to-analog converter from resistors, and run small neural networks on the board itself. Jeonbuk is being built up as Korea's Physical AI hub, and this course is a hands-on first step into that field.

<div style="clear: both;"></div>

**No purchases required**

- **Textbook.** The main text, *Lessons in Electric Circuits Vol. IV*, is free online. The other books are optional references.
- **Class kits.** Arduino UNO and ESP32 kits are provided in class, one per team of 2–3.
- **Simulators.** Every lab also runs in a free browser simulator, so you can finish it at home:
  - [Wokwi](https://wokwi.com) for Arduino, ESP32, and Pico code
  - [Tinkercad Circuits](https://www.tinkercad.com/circuits) for resistor and analog circuits
  - [LogiSim Evolution](https://github.com/logisim-evolution/logisim-evolution) for logic gates

**Related course:** [CBNU Computer Architecture](/courses/2027/cbnu-arch/) (2027-1) uses the same LogiSim labs for gates, adders, and counters, and continues from logic gates up to a working CPU.

---

논리설계의 기초(수 체계, 부울 대수, 최소항·최대항, 카르노 맵, NAND/NOR 회로, 가산기, 멀티플렉서·디코더)를 손 계산·Python·LogiSim으로 익히고, 매주 Arduino/ESP32 보드와 Wokwi·Tinkercad 시뮬레이터로 *Embedded AI* 실습을 진행합니다. 교재 구매는 필요 없습니다(무료 온라인 교재). 강의는 영어로 진행됩니다.
