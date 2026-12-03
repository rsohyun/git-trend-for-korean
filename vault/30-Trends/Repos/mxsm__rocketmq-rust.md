---
repo: mxsm/rocketmq-rust
url: https://github.com/mxsm/rocketmq-rust
language: 
stars: 
summary: "아파치 록켓MQ(Apache RocketMQ)를 러스트(Rust)로 다시 구현하여, 고성능과 메모리 안전성을 제공하는 메시지 미들웨어입니다."
main_category: "개발자 도구"
categories: ["개발자 도구", "백엔드", "데이터베이스"]
first_seen: 
last_seen: 
appearances: 0
tags: [ai-trend, repo]
---
# mxsm/rocketmq-rust

> 아파치 록켓MQ(Apache RocketMQ)를 러스트(Rust)로 다시 구현하여, 고성능과 메모리 안전성을 제공하는 메시지 미들웨어입니다.

## 개요
아파치 록켓MQ 프로토콜을 러스트 기반으로 재구현하여 대규모 시스템 간에 메시지를 안전하고 빠르게 주고받을 수 있게 해 줍니다. 기존 자바 기반 록켓MQ가 차지하던 메모리 부담과 성능 한계를 해결합니다. NameServer, Broker, Client SDK 등을 조합하여 독립된 메시지 처리 클러스터를 구성하고 실행할 수 있습니다.

## 주요 기능
- 메모리 안전성: 러스트 언어의 소유권 모델을 통해 컴파일 단계에서 데이터 경합 등의 버그를 방지합니다.
- 비동기 성능: 도시오(Tokio) 기반 비동기 입출력 처리로 고성능 메시지 처리를 지원합니다.
- 프로토콜 호환: 기존 아파치 록켓MQ 원격 통신 프로토콜 및 gRPC 서비스를 그대로 지원합니다.
- 다양한 저장소 지원: 기본 로컬 파일 저장소 외에 락스DB(RocksDB) 등을 저장소 백엔드로 선택할 수 있습니다.
- 보안 및 관측성: 접근 제어(ACL), TLS 보안 통신과 함께 오픈텔레메트리(OpenTelemetry) 지표 수집을 지원합니다.

## 참고·주의
- 이 저장소는 아파치 재단 공식 배포판이 아닌 커뮤니티에서 러스트로 독자 구현한 버전입니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
