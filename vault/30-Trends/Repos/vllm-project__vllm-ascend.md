---
repo: vllm-project/vllm-ascend
url: https://github.com/vllm-project/vllm-ascend
language: Python
stars: 3500
summary: "화웨이 어센드 NPU 환경에서 고성능 대형 언어 모델 서빙 프레임워크인 vLLM을 원활하게 실행할 수 있게 해 주는 하드웨어 연동 플러그인입니다."
main_category: "로컬 AI"
categories: ["로컬 AI", "개발자 도구", "AI 에이전트"]
first_seen: 2026-12-17
last_seen: 2026-12-19
appearances: 2
tags: [ai-trend, repo]
---
# vllm-project/vllm-ascend

> 화웨이 어센드 NPU 환경에서 고성능 대형 언어 모델 서빙 프레임워크인 vLLM을 원활하게 실행할 수 있게 해 주는 하드웨어 연동 플러그인입니다.

## 개요
화웨이 어센드(Huawei Ascend) NPU 하드웨어에서 vLLM을 그대로 구동하지 못하는 문제를 해결합니다. 어센드 전용 백엔드를 연결하여 대형 언어 모델과 다중 모달 모델 등을 어센드 칩에서 곧바로 실행할 수 있게 돕습니다. 공식 가이드에 따라 플러그인을 설치하고 설정하면 어센드 환경에서 모델 추론과 서빙을 수행할 수 있습니다.

## 주요 기능
- 하드웨어 연동: 화웨이 어센드 NPU 백엔드를 vLLM에 연결하여 호환성을 제공합니다.
- 다양한 모델 지원: 트랜스포머 계열, 혼합 전문가(MoE), 임베딩, 멀티모달 LLM을 실행할 수 있습니다.
- 대규모 분산 처리: 대규모 전문가 병렬(EP) 배포 기능을 활용할 수 있습니다.

## 참고·주의
- 화웨이 Atlas 800I A 하드웨어 환경이 필요합니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
| 2026-12-17 | 10위 (+6) | – | – | 3,354 |
| 2026-12-19 | 12위 (+30) | – | – | 3,500 |
