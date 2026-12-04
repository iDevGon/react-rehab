# 미션 09: 애니메이션 프레임

[공통 요구사항](./common-requirements.md)

## 목적

requestAnimationFrame으로 드래그 미리보기 업데이트를 모읍니다.

## 대상 파일

`apps/web/src/missions/animation-frame/Exercise.tsx`

## 스타터 동작

스타터는 포인터 이동마다 즉시 갱신합니다. 처음 잡은 위치 기준의 상대 좌표를 유지하세요. 포인터를 놓을 때 프레임이 아직 실행되지 않았어도 마지막 드래그 위치를 유지합니다. 포인터 취소 시 미반영 이동은 버리고 마지막 반영 위치를 유지합니다.

## 요구사항

- 드래그 중에만 포인터 이동을 추적하고 최신 좌표를 유지합니다.
- requestAnimationFrame으로 프레임당 최대 한 번 최신 좌표를 반영합니다.
- 놓을 때 마지막 위치를 유지하고 취소 또는 언마운트 시 예약 프레임을 취소합니다.

## 수동 확인

- 빠르게 드래그하며 미리보기와 갱신 횟수를 확인합니다.
- 포인터를 놓은 후 이동해도 위치가 바뀌지 않는지 확인합니다.

## 회고

- 프레임 스케줄링과 고정 타이머 스로틀의 차이는 무엇인가요?
- 예약 좌표를 렌더링 상태와 분리하는 이유는 무엇인가요?

## 테스트

```bash
pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.test.tsx
```
