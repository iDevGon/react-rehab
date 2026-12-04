# 미션 10: 동시성 렌더링

[공통 요구사항](./common-requirements.md)

## 목적

큰 목록을 렌더링하면서 검색 입력과 카테고리 조작의 응답성을 유지합니다.

## 대상 파일

`apps/web/src/missions/concurrent-rendering/Exercise.tsx`

## 스타터 동작

스타터는 비용이 높은 1,200개 행을 동기적으로 렌더링합니다. 행의 인위적인 연산 비용과 결과 데이터는 유지하세요. transition과 deferred search가 모두 완료되면 Ready를 표시하고, 이전 검색 결과 표시 상태와 카테고리 전환 대기 상태를 구분합니다. 자동 테스트는 훅 사용 및 최종 결과를 확인하며 응답성, 메모이제이션, 중간 상태 표시는 직접 검증합니다.

## 요구사항

- 검색 입력은 즉시 반영하고 느린 목록에 useDeferredValue를 사용합니다.
- 카테고리 전환에 useTransition을 사용하고 입력을 막지 않으면서 pending 및 stale 상태를 표시합니다.
- 비싼 목록 컴포넌트를 분리하고 메모이제이션하여 업데이트 완료 후 결과를 정확하게 표시합니다.

## 수동 확인

- 큰 목록 렌더링 중 빠르게 입력하며 응답성과 stale 표시를 확인합니다.
- 카테고리를 빠르게 전환하며 pending 표시 및 최종 결과를 확인합니다.

## 회고

- deferred value와 transition은 디바운스와 어떻게 다른가요?
- 느린 렌더링을 긴급 업데이트와 분리해야 하는 이유는 무엇인가요?

## 테스트

```bash
pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.test.tsx
```
