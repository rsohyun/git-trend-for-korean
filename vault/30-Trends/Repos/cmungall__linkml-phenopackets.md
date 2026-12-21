---
repo: cmungall/linkml-phenopackets
url: https://github.com/cmungall/linkml-phenopackets
language: 
stars: 
summary: "질병 생물학 데이터 표준인 페노패킷(Phenopackets)을 링크엠엘(LinkML) 형식으로 변환해 주는 도구입니다."
main_category: "개발자 도구"
categories: ["개발자 도구", "데이터 변환", "바이오인포매틱스"]
first_seen: 
last_seen: 
appearances: 0
tags: [ai-trend, repo]
---
# cmungall/linkml-phenopackets

> 질병 생물학 데이터 표준인 페노패킷(Phenopackets)을 링크엠엘(LinkML) 형식으로 변환해 주는 도구입니다.

## 개요
페노패킷 데이터 구조를 링크엠엘 스키마로 변환하여 다양한 데이터 검증과 도구 활용을 지원합니다. 기존 프로토콜 버퍼(Protobuf) 방식에서 처리하기 어려운 필수값 검증이나 온톨로지 제약 조건 문제를 해결합니다. 제공되는 변환 스크립트를 실행하여 파이썬 클래스, JSON 스키마, RDF 데이터 등을 생성할 수 있습니다.

## 주요 기능
- 추가 데이터 검증: 프로토콜 버퍼에서 지원하지 않는 필수값 및 온톨로지 제약 조건을 검증합니다.
- 코드 및 스키마 생성: 파이썬 클래스, JSON 스키마 등 개발에 필요한 도구와 모델을 자동으로 생성합니다.
- RDF 변환 지원: 페노패킷 데이터를 RDF 형식으로 가져오고 내보낼 수 있습니다.
- 의미론적 주석 처리: 스키마에 의미론적 주석과 외부 표준 매핑 정보를 추가합니다.
- 크로스 스키마 통합: 서로 다른 스키마 간의 통합과 연동을 지원합니다.

## 참고·주의
- 이 저장소는 공식 GA4GH 페노패킷 스키마가 아니며 실험적인 변환 버전입니다.
- 변환 스크립트는 특정 프로토콜 버퍼 주석 규칙에 의존하므로 다른 스키마에는 범용적으로 사용할 수 없습니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
