# 미션 03: 파생 상태

![목표 화면 시안](../../../apps/web/public/mission-previews/ko/derived-state.svg)

시안은 동작 예시입니다. 색상과 배치는 자유롭게 구현하세요.

[공통 요구사항](./common-requirements.md)

## 목표

카페 장바구니의 총수량, 총가격, 선택한 상품 개수를 현재 데이터에서 계산하세요. 초기 코드는 상품 목록과 동작하지 않는 수량 버튼, 잘못된 합계를 표시합니다.

**수정할 파일:** `apps/web/src/missions/derived-state/Exercise.tsx`

## 구현할 기능

- 장바구니 행의 현재 수량을 합산해 총수량을 표시합니다.
- 각 상품의 단가와 수량으로 총가격을 계산합니다.
- 체크한 상품의 개수를 표시합니다.
- 증가·감소 버튼으로 수량을 변경하면 합계를 즉시 갱신합니다. 수량은 0 미만이 될 수 없습니다.
- 계산 가능한 합계는 별도 상태에 중복 저장하지 않습니다.

## UI 문구와 테스트 기준

아래 문구는 자동 테스트가 찾는 이름입니다. 한국어 또는 기존 영어 문구 중 하나를 사용하세요. 예시 데이터와 옵션 값은 그대로 유지합니다.

| 한국어 | 기존 영어 |
| --- | --- |
| `총수량` | `Total quantity` |
| `총가격` | `Total price` |
| `선택한 상품` | `Selected items` |
| `커피 원두 수량 증가` | `Increase Coffee Beans` |
| `종이 필터 수량 감소` | `Decrease Paper Filters` |

## 직접 확인하기

1. 초기 총수량은 6, 총가격은 $74.00입니다.
2. Coffee Beans와 Paper Filters를 체크하면 선택한 상품은 2개입니다.
3. Coffee Beans를 한 개 늘리고 Paper Filters를 한 개 줄이면 총수량은 6, 총가격은 $90.00입니다.
4. 수량을 반복해서 줄여도 음수가 되지 않습니다.

## 제약사항

- 합계를 독립 상태로 저장하거나 효과로 동기화하지 마세요. 원본 데이터는 직접 변경하지 않습니다.

## 테스트 실행

```bash
pnpm --filter @react-rehab/web test src/missions/derived-state/Exercise.ko.test.tsx
```

요구사항과 테스트, 직접 확인 항목을 모두 충족하면 완료로 표시하세요. AI 채점: `$rehab-eval 3`.
