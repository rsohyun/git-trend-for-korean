---
repo: physicsdolphin/nv-uefi-unlocker
url: https://github.com/physicsdolphin/nv-uefi-unlocker
language: Rust
stars: 5760
summary: "NVIDIA 지포스 그래픽카드의 AI 연산 성능 제한을 UEFI 부팅 과정에서 풀어주는 프로그램입니다."
main_category: "로컬 AI"
categories: ["로컬 AI", "하드웨어 유틸", "개발자 도구"]
first_seen: 2026-12-31
last_seen: 2026-12-31
appearances: 1
tags: [ai-trend, repo]
---
# physicsdolphin/nv-uefi-unlocker

> NVIDIA 지포스 그래픽카드의 AI 연산 성능 제한을 UEFI 부팅 과정에서 풀어주는 프로그램입니다.

## 개요
이 도구는 그래픽카드 드라이버가 로드되기 전에 시스템 설정을 수정하여, 출고 시 절반으로 제한된 텐서(Tensor) 연산 성능을 온전하게 끌어냅니다. 하드웨어 성능 제한으로 인해 AI 학습이나 추론 속도가 느려지는 문제를 해결합니다. 사용자는 USB 드라이브에 파일을 넣고 컴퓨터를 켜서 부팅하는 것만으로 간단하게 기능을 적용할 수 있으며, 컴퓨터를 끄면 원래 상태로 안전하게 복원됩니다.

## 주요 기능
- AI 연산 속도 향상: FP16, BF16, TF32 등의 텐서 연산 성능을 최대 약 2.6배까지 높여 줍니다.
- 자동 부팅 적용: U 파에서 부팅할 때 드라이버 로드 전 자동으로 설정이 적용되어 윈도우나 리눅스로 진입합니다.
- VBIOS 보호: 그래픽카드 내부 펌웨어(VBIOS)를 직접 수정하지 않으므로 위험이 없고 컴퓨터를 끄면 초기화됩니다.
- 다양한 시리즈 지원: 지포스 GTX 16 및 RTX 20, 30, 40 시리즈의 다양한 데스크톱 및 노트북 그래픽카드를 지원합니다.

## 참고·주의
- 컴퓨터를 완전히 끄거나 절전 모드(S4)를 사용해야 하며, 일부 절전 모드(S3) 복귀 시 설정이 풀릴 수 있습니다.
- Pascal(GTX 10 시리즈) 이전 모델과 최신 RTX 50 시리즈, 호퍼(Hopper) 등은 지원하지 않습니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
| 2026-12-31 | 13위 (+1,217) | – | – | 5,760 |
