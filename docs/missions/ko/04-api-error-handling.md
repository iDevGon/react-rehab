# 미션 04: API 오류 처리

![목표 화면 시안](../../../apps/web/public/mission-previews/ko/api-error-handling.svg)

시안은 동작 예시입니다. 색상과 배치는 자유롭게 구현하세요.

[공통 요구사항](./common-requirements.md)

## 목표

프로필을 불러오는 화면에서 요청 중, 성공, 실패, 재시도 상태를 구분하세요. 초기 코드에는 요청 함수와 버튼, 실패 옵션이 있습니다.

**수정할 파일:** `apps/web/src/missions/api-error-handling/Exercise.tsx`

## 구현할 기능

- ‘프로필 불러오기’를 누르면 GET /api/profile을 호출합니다.
- 실패 옵션을 켜면 GET /api/profile?fail=true를 호출합니다.
- 요청 중에는 status 역할로 로딩 상태를 표시합니다.
- 성공 시 응답의 이름·이메일·프로젝트를 표시합니다.
- 실패 시 alert 역할로 오류를 표시합니다.
- 재시도는 같은 요청 흐름을 사용합니다. 요청 시작 시 이전 오류를 지우고 성공하면 데이터로 대체합니다.

## UI 문구와 테스트 기준

아래 문구는 자동 테스트가 찾는 이름입니다. 한국어 또는 기존 영어 문구 중 하나를 사용하세요. 예시 데이터와 옵션 값은 그대로 유지합니다.

| 한국어 | 기존 영어 |
| --- | --- |
| `프로필 불러오기` | `Load profile` |
| `다음 요청 실패시키기` | `Make next request fail` |
| `프로필 불러오는 중` | `Loading profile` |
| `프로필을 불러오지 못했습니다` | `Could not load profile` |
| `재시도` | `Retry` |

### 모의 API

`GET /api/profile` — 200

```json
{ "id": "profile_ada", "name": "Ada Lovelace", "email": "ada@example.com", "project": "analytical-engine" }
```

`GET /api/profile?fail=true` — 500

```json
{ "error": { "code": "PROFILE_UNAVAILABLE", "message": "Could not load profile" } }
```

## 직접 확인하기

1. 프로필을 불러오면 로딩 상태가 먼저 보이고 Ada Lovelace 정보가 표시됩니다.
2. 실패 옵션을 켜고 요청하면 오류가 표시됩니다.
3. 실패 옵션을 끈 뒤 재시도하면 이전 오류가 즉시 사라지고 정보가 다시 표시됩니다.

## 제약사항

- 제공된 MSW API만 사용합니다. 성공 데이터와 오류를 동시에 표시하지 마세요.

## 테스트 실행

```bash
pnpm --filter @react-rehab/web test src/missions/api-error-handling/Exercise.ko.test.tsx
```

요구사항과 테스트, 직접 확인 항목을 모두 충족하면 완료로 표시하세요. AI 채점: `$rehab-eval 4`.
