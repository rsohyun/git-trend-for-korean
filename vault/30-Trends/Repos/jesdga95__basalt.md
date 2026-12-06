---
repo: jesdga95/basalt
url: https://github.com/jesdga95/basalt
language: C++
stars: 3383
summary: "NVIDIA Blackwell 그래픽카드에 최적화되어 대형 언어 모델을 로컬에서 실행할 수 있게 해 주는 추론 엔진입니다."
main_category: "로컬 AI"
categories: ["로컬 AI", "AI 인프라", "개발자 도구"]
first_seen: 2026-12-07
last_seen: 2026-12-07
appearances: 1
tags: [ai-trend, repo]
---
# jesdga95/basalt

> NVIDIA Blackwell 그래픽카드에 최적화되어 대형 언어 모델을 로컬에서 실행할 수 있게 해 주는 추론 엔진입니다.

## 개요
대형 언어 모델을 개인 컴퓨터에서 원활하게 구동할 수 있도록 도와주는 로컬 인공지능 추론 도구입니다. 그래픽카드 메모리(VRAM) 용량이 부족할 때 시스템 메모리를 함께 활용하여 대형 모델을 실행할 수 없는 문제를 해결합니다. 사용자는 설정 파일에 모델 경로와 실행 옵션을 입력한 뒤 서버를 실행하여 OpenAI 및 Anthropic API 형식으로 인공지능 모델과 대화할 수 있습니다.

## 주요 기능
- 오픈AI API 호환: OpenAI 및 Anthropic API 규격을 지원하여 기존에 쓰던 응용 프로그램과 쉽게 연동할 수 있습니다.
- 대규모 모델 지원: VRAM 용량이 부족해도 시스템 RAM을 나누어 활용하므로 큰 모델을 실행할 수 있습니다.
- 다양한 모델 실행: Qwen, DeepSeek, Gemma 등 여러 대형 언어 모델과 비전 모델을 로컬 환경에서 구동합니다.
- 멀티 GPU 지원: 여러 대의 그래픽카드를 함께 묶어 모델 구동 성능을 높일 수 있습니다.
- 비디오 및 문서 분석: 텍스트뿐만 아니라 PDF 문서와 동영상을 입력하여 내용을 분석할 수 있습니다.

## 참고·주의
- NVIDIA Blackwell 그래픽카드(컴퓨팅 능력 12.0 이상)와 CUDA 13 환경이 필수입니다.
- 사전 빌드된 리눅스 판본은 glibc 2.38 및 libstdc++ 최신 버전을 요구하여 Ubuntu 22.04 등 구형 배포판에서는 직접 소스 코드를 빌드해야 합니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
| 2026-12-07 | 5위 (+304) | – | – | 3,383 |
