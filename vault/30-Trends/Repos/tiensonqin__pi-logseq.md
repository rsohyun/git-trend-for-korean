---
repo: tiensonqin/pi-logseq
url: https://github.com/tiensonqin/pi-logseq
language: 
stars: 
summary: "대화형 AI 도구 pi의 대화 기록과 기억을 Logseq 데이터베이스에 자동으로 동기화해 주는 확장 프로그램입니다."
main_category: "개발자 도구"
categories: ["개발자 도구", "노트 작성", "AI 에이전트"]
first_seen: 
last_seen: 
appearances: 0
tags: [ai-trend, repo]
---
# tiensonqin/pi-logseq

> 대화형 AI 도구 pi의 대화 기록과 기억을 Logseq 데이터베이스에 자동으로 동기화해 주는 확장 프로그램입니다.

## 개요
pi 대화 프로그램의 세션 기록과 기억 내용을 Logseq 노트에 자동으로 정리해 주는 도구입니다. 대화 내용을 일일이 복사해서 붙여넣어야 하는 불편함을 없애고, 대화 속 기억과 할 일을 Logseq에 바로 저장합니다. 사용자는 확장 프로그램을 실행한 상태로 pi를 켜고 대화하면, Logseq 그래프에 대화 페이지와 메모가 자동으로 생성됩니다. 내부적으로는 ClojureScript로 작성된 단일 자바스크립트 파일로 동작하여 별도의 복잡한 실행 과정이 필요 없습니다.

## 주요 기능
- 대화 동기화: pi에서 나눈 대화 내용을 Logseq의 개별 페이지로 자동 생성하고 업데이트합니다.
- 일일 노트 연결: 오늘 날짜의 일일 노트에 대화 페이지로 바로 갈 수 있는 링크를 남깁니다.
- 할 일 관리: 대화 중에 나온 할 일을 Logseq의 상태 값과 연결된 작업 블록으로 저장합니다.
- 장기 기억 저장: 대화에서 중요한 기억을 자동으로 포착해 Logseq와 일일 노트에 저장합니다.
- 기억 불러오기: 저장된 기억을 대화 맥락에 자동으로 주입해 이어지는 대화에서 활용합니다.

## 참고·주의
- Logseq 데이터베이스 그래프 경로와 pi 확장 프로그램 실행 설정이 필요합니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
