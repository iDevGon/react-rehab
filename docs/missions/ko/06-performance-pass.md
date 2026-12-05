# 미션 06: 성능 개선

![목표 화면 시안](../../../apps/web/public/mission-previews/ko/performance-pass.svg)

시안은 동작 예시입니다. 색상과 배치는 자유롭게 구현하세요.

[공통 요구사항](./common-requirements.md)

## 목표

프로젝트 검색 기능은 유지하면서 밀도 전환 시 불필요하게 반복되는 비용이 큰 필터 계산을 줄이세요. 초기 코드의 계산 횟수를 기준으로 비교합니다.

**수정할 파일:** `apps/web/src/missions/performance-pass/Exercise.tsx`

## 구현할 기능

- 프로젝트 이름으로 필터링하는 기존 동작을 유지합니다.
- 검색어가 변경되면 필터 계산을 다시 실행합니다.
- 밀도 전환처럼 검색과 무관한 상태 변경에서는 비싼 필터 계산을 반복하지 않습니다.
- 실제 계산 횟수를 화면에 유지합니다.

## UI 문구와 테스트 기준

아래 문구는 자동 테스트가 찾는 이름입니다. 한국어 또는 기존 영어 문구 중 하나를 사용하세요. 예시 데이터와 옵션 값은 그대로 유지합니다.

| 한국어 | 기존 영어 |
| --- | --- |
| `프로젝트 검색` | `Filter projects` |
| `밀도 전환` | `Toggle density` |
| `계산 횟수` | `Calculation runs` |

## 직접 확인하기

1. deck을 검색하면 Deck Builder가 표시됩니다.
2. 계산 횟수를 확인한 뒤 밀도만 여러 번 전환해도 횟수는 바뀌지 않습니다.
3. 검색어를 다시 변경하면 필터 결과와 계산 횟수가 갱신됩니다.

## 제약사항

- 계산 횟수를 하드코딩하거나 제거하지 마세요. 모든 값을 무조건 메모이제이션하지 않습니다.

## 테스트 실행

```bash
pnpm --filter @react-rehab/web test src/missions/performance-pass/Exercise.ko.test.tsx
```

요구사항과 테스트, 직접 확인 항목을 모두 충족하면 완료로 표시하세요. AI 채점: `$rehab-eval 6`.
