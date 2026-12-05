---
name: rehab-eval
description: Grade and review a React Rehab mission attempt by mission number (01–10), using the matching Korean or English requirements and tests. Do not solve the mission.
---

# React Rehab 채점

## 입력

사용 예: `$rehab-eval 2`, `$rehab-eval 02 ko`, `$rehab-eval 7 en`.
첫 번째 인자는 미션 번호(1–10), 두 번째는 선택 언어(`ko` 기본값, `en`)입니다.
번호가 없거나 범위를 벗어나면 번호를 확인합니다. 미션 번호는
`docs/missions/<locale>/<두 자리 번호>-*.md` 파일로 정확히 해석합니다.

## 평가 절차

1. 지정 언어의 `common-requirements.md`와 해당 번호의 상세 요구사항을 읽습니다.
   문서가 없거나 번호에 대응하는 파일이 여러 개이면 채점을 중단하고 이유를 알립니다.
2. 문서 파일명에서 미션 ID를 확인하고 `apps/web/src/missions/<id>/Exercise.tsx` 및
   해당 미션의 관련 타입, 훅, 컴포넌트를 읽습니다. 현재 작업 트리의 미커밋 코드도 평가 대상입니다.
3. 동일 언어의 `Exercise.<locale>.test.tsx`를 읽고 아래 명령으로 해당 파일만 실행합니다.

   ```bash
   pnpm --filter @react-rehab/web test src/missions/<id>/Exercise.<locale>.test.tsx
   ```

   예: 2번 한국어는 `src/missions/validated-modal-form/Exercise.ko.test.tsx`.
   한국어 테스트는 한국어 UI 문구와 기존 영어 초기 코드 문구를 모두 허용합니다.
   지정하지 않은 언어의 테스트 실패를 감점 근거로 삼지 않습니다.
4. 문서의 요구사항별로 통과/부분 충족/미충족/미확인을 판단합니다.
   테스트는 증거일 뿐이며, 테스트에 없는 요구사항도 직접 코드와 브라우저에서 확인합니다.
   UI 동작이 중요한 경우 브라우저로 확인하고, 확인하지 못했으면 명시합니다.
5. 코드 리뷰: 상태 설계, 불변성, 접근성, 오류 처리, 정리 작업, 성능 등
   해당 미션의 학습 목표에 맞는 문제만 지적합니다. 시각 시안은 채점하지 않습니다.

## 채점 및 응답

100점 기준: 요구사항 충족 60점, 해당 언어 자동 테스트 25점, 코드 품질 15점.
요구사항 점수는 항목별로 동일 배점(부분 충족은 절반), 테스트 점수는 통과 비율로
산정하고, 코드 품질 감점에는 구체적인 파일/줄과 근거를 제시합니다.
환경 문제로 실행하지 못한 테스트는 0점으로 단정하지 말고 미확인으로 표시하며
확정 점수 대신 확인된 점수 범위를 제공합니다.

- PASS: 모든 필수 요구사항 및 해당 언어 테스트 충족
- PARTIAL: 일부 요구사항만 충족하거나 검증이 불완전함
- FAIL: 핵심 동작 미구현 또는 대부분의 필수 요구사항 미충족

한국어 또는 지정 언어로 결과를 작성합니다.
1. 미션 번호·이름, PASS/PARTIAL/FAIL, 점수
2. 읽은 요구사항 문서와 실제 실행한 테스트 명령 및 통과/실패 개수
3. 요구사항별 체크리스트 및 미충족 근거
4. 코드 리뷰 발견 사항(심각도순, 파일/줄 포함)
5. 사용자가 직접 수행할 다음 변경 한 가지

평가 중에는 소스, 테스트, 완료 상태를 수정하지 않습니다. 평가 후 사용자가 명시적으로
풀이 코드를 요청하기 전에는 전체 대체 구현을 제공하지 않습니다.
