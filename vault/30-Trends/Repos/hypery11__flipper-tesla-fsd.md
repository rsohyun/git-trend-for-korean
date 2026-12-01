---
repo: hypery11/flipper-tesla-fsd
url: https://github.com/hypery11/flipper-tesla-fsd
language: 
stars: 
summary: "Flipper Zero와 ESP32를 이용해 테슬라 차량의 FSD 지역 제한을 해제하고 주행 보조 기능을 보조하는 오픈소스 CAN 버스 툴킷입니다."
main_category: "기기 유틸"
categories: ["기기 유틸", "개발자 도구"]
first_seen: 
last_seen: 
appearances: 0
tags: [ai-trend, repo]
---
# hypery11/flipper-tesla-fsd

> Flipper Zero와 ESP32를 이용해 테슬라 차량의 FSD 지역 제한을 해제하고 주행 보조 기능을 보조하는 오픈소스 CAN 버스 툴킷입니다.

## 개요
테슬라 차량의 CAN 버스(차량 내 통신망) 통신을 조작하여 정식 FSD(Full Self-Driving, 완전 자율주행) 기능의 지역 제한을 풀거나 주행 보조 장치의 스티어링 휠 파지 경고를 우회할 수 있는 도구입니다. 고가의 상용 장비인 S3XY Commander를 대체하는 저렴한 대안으로 활용할 수 있습니다. 사용자는 Flipper Zero 기기나 ESP32 보드에 이 프로그램을 설치하고 차량에 연결하여 실시간 차량 상태를 확인하고 각종 기능을 제어할 수 있습니다.

## 주요 기능
- FSD 지역 제한 해제: 비활성화된 FSD 기능을 비트 조작을 통해 사용할 수 있게 만듭니다.
- 내비게이터 경고 우회(Nag Killer): 핸들을 잡으라는 경고가 울리지 않도록 자연스러운 토크 신호를 주기적으로 보냅니다.
- 실시간 BMS 대시보드: 차량 배터리 관리 시스템(BMS) 상태를 실시간으로 모니터링합니다.
- TLSSC 복구: 테슬라로부터 제재를 받은 차량에서 신호등 및 정지 표지판 제어 기능을 복구합니다.
- 하드웨어 자동 감지: 차량의 하드웨어 버전(HW3, HW4 등)을 자동으로 감지하여 적절한 설정을 적용합니다.

## 참고·주의
- FSD 기능 사용을 위해서는 테슬라의 유료 FSD 패키지나 구독이 사전에 필요합니다.
- 테슬라 측의 펌웨어 업데이트나 정책에 따라 VIN(차량 식별 번호) 단위의 제재 조치가 발생할 수 있습니다.

## 등장 기록
| 날짜 | Today | Week | Month | ★ |
|---|---|---|---|---|
