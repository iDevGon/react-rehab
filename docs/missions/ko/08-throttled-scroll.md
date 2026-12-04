# 미션 08: 스로틀 스크롤

[공통 요구사항](./common-requirements.md)

## 목적

연속 스크롤에서 진행률 업데이트를 제한합니다.

## 대상 파일

`apps/web/src/missions/throttled-scroll/Exercise.tsx`

## 스타터 동작

스타터는 스크롤 이벤트마다 갱신합니다. scrollTop을 스크롤 가능한 거리로 나눈 뒤 100을 곱하고 정수로 반올림하는 계산을 유지하세요. 첫 이벤트는 즉시 반영하고, 제한 구간 안에서 발생한 마지막 이벤트는 구간 끝에 반영합니다.

## 요구사항

- 첫 스크롤은 즉시 진행률을 갱신합니다.
- 스크롤 중 최소 100ms 간격으로 업데이트하고 마지막 위치를 반영합니다.
- 언마운트 시 예약 작업을 취소하고 실제 갱신 횟수를 유지합니다.

## 수동 확인

- 연속 스크롤하면서 스타터와 갱신 횟수를 비교합니다.
- 스크롤을 멈추고 마지막 진행률을 확인합니다.

## 회고

- 연속 진행률에는 왜 디바운스가 적합하지 않을까요?
- leading과 trailing 갱신의 차이는 무엇인가요?

## 테스트

```bash
pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.test.tsx
```
