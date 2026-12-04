---
repo: mattzcarey/everystate
url: https://github.com/mattzcarey/everystate
language: 
stars: 
summary: "자바 없이 동작하는 매우 빠른 TLA+ 모델 검사기(TLA+ model checker)로, 소프트웨어 설계 단계에서 버그를 찾아줍니다."
main_category: "개발자 도구"
categories: ["개발자 도구", "소프트웨어 테스팅", "코드 분석"]
first_seen: 
last_seen: 
appearances: 0
tags: [ai-trend, repo]
---
# mattzcarey/everystate

> 자바 없이 동작하는 매우 빠른 TLA+ 모델 검사기(TLA+ model checker)로, 소프트웨어 설계 단계에서 버그를 찾아줍니다.

## 개요
소프트웨어를 구현하기 전에 동시성 문제나 교착 상태 같은 설계 결함을 미리 찾을 수 있도록 돕는 도구입니다. 복잡한 시스템 명세를 입력받아 모든 상태를 검사하고, 문제가 발견되면 그 과정을 상세히 출력합니다. 사용자는 명령줄이나 자바스크립트 환경에서 명세 파일과 설정 파일을 실행하여 결과를 확인할 수 있습니다.

## 주요 기능
- 모델 검사: TLA+ 명세와 설정 파일을 읽어 모든 도달 가능한 상태를 확인하고 결과를 출력합니다.
- 무작위 시뮬레이션: 규모가 너무 큰 모델을 재현 가능한 난수로 무작위 검사합니다.
- 추적 검증: 실제 시스템의 실행 로그가 명세와 일치하는지 확인합니다.
- 병렬 검색: 여러 개의 작업 단위를 사용하여 결과를 유지하면서 빠르게 검사합니다.
- SQLite 저장소 지원: 상태 데이터를 메모리 대신 SQLite 데이터베이스에 저장하여 메모리 사용량을 줄입니다.
- PlusCal 변환: PlusCal 코드를 자바 번역기와 동일한 결과로 변환합니다.

## 참고·주의
- 웹어셈블리(WebAssembly) 빌드는 네이티브 빌드보다 약 2배 느리고 파일 기반 커뮤니티 연산자를 사용할 수 없습니다.
- SQLite 저장소 기능은 사전 빌드된 npm 패키지와 홈브루(Homebrew) 공식 수식에 포함되어 있지 않습니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
