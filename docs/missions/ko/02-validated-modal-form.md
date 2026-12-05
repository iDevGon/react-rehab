# 미션 02: 검증이 있는 모달 폼

![목표 화면 시안](../../../apps/web/public/mission-previews/ko/validated-modal-form.svg)

시안은 동작 예시입니다. 색상과 배치는 자유롭게 구현하세요.

[공통 요구사항](./common-requirements.md)

## 목표

팀 연락처 목록에 새 연락처를 추가하는 모달을 만드세요. 초기 코드는 연락처 추가 버튼과 빈 목록만 제공합니다.

**수정할 파일:** `apps/web/src/missions/validated-modal-form/Exercise.tsx`

## 구현할 기능

- ‘연락처 추가’를 누르면 접근 가능한 이름이 있는 ‘새 연락처’ 모달을 엽니다. 모든 입력에 접근 가능한 레이블을 연결합니다.
- 이름·이메일은 텍스트, 직무는 선택(Designer, Engineer, PM), 시작일은 날짜, 초대 메일 발송은 체크박스로 입력합니다.
- 이름은 공백 제거 후 2자 이상, 이메일은 공백 제거 후 유효한 형식이며 중복되지 않아야 합니다.
- 직무와 시작일은 필수입니다. 시작일은 오늘 이후(오늘 포함)이며 초대 동의는 체크해야 합니다.
- 잘못된 제출은 모달을 유지하고 필드별 오류를 표시합니다. 유효해진 필드의 오류만 지웁니다.
- 유효한 제출은 React 상태에 연락처를 저장하고 모달을 닫으며 폼을 초기화합니다. 이름·이메일·직무·시작일을 목록에 표시합니다.
- 취소 또는 Escape로 저장하지 않고 닫습니다. 실제 이메일 발송이나 서버 저장은 하지 않습니다.

## UI 문구와 테스트 기준

아래 문구는 자동 테스트가 찾는 이름입니다. 한국어 또는 기존 영어 문구 중 하나를 사용하세요. 예시 데이터와 옵션 값은 그대로 유지합니다.

| 한국어 | 기존 영어 |
| --- | --- |
| `연락처 추가` | `Add contact` |
| `새 연락처` | `New contact` |
| `이름` | `Name` |
| `이메일` | `Email` |
| `직무` | `Role` |
| `시작일` | `Start date` |
| `초대 메일 발송` | `Send invitation email` |
| `연락처 저장` | `Save contact` |
| `취소` | `Cancel` |
| `이름을 입력하세요` | `Name is required` |
| `이름은 2자 이상이어야 합니다` | `Name must be at least 2 characters` |
| `이메일을 입력하세요` | `Email is required` |
| `올바른 이메일 주소를 입력하세요` | `Enter a valid email address` |
| `이미 등록된 이메일입니다` | `Email already exists` |
| `직무를 선택하세요` | `Role is required` |
| `시작일을 입력하세요` | `Start date is required` |
| `시작일은 과거일 수 없습니다` | `Start date cannot be in the past` |
| `초대 메일 발송에 동의하세요` | `Invitation consent is required` |

직무 옵션 값은 `Designer`, `Engineer`, `PM`을 사용합니다. 시작일은 YYYY-MM-DD 형식입니다.

## 직접 확인하기

1. 모달을 열고 빈 폼을 저장하면 필수 입력 오류가 모두 나타납니다.
2. 이름을 한 글자, 이메일을 잘못된 형식, 시작일을 어제 날짜로 입력하면 각각의 오류가 표시됩니다.
3. 이름만 올바르게 바꾸면 이름 오류만 사라집니다.
4. 유효한 값을 저장하면 연락처가 목록에 표시되고, 다시 열면 빈 폼입니다.
5. 같은 이메일로 다시 저장하면 모달이 열린 채 중복 오류가 표시됩니다.
6. 취소와 Escape로 닫았을 때 목록이 바뀌지 않습니다.

## 제약사항

- 입력에는 접근 가능한 레이블을 연결하고 모달은 dialog 역할과 이름을 가집니다.
- 입력값과 저장된 연락처를 구분하세요. 오류 메시지를 저장 데이터에 포함하지 않습니다.
- 서버·DB·localStorage 저장 및 실제 이메일 발송은 필요하지 않습니다.

## 테스트 실행

```bash
pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.ko.test.tsx
```

요구사항과 테스트, 직접 확인 항목을 모두 충족하면 완료로 표시하세요. AI 채점: `$rehab-eval 2`.
