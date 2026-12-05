import type { MissionLocaleBundle } from "../types";

export const ko: MissionLocaleBundle = {
  app: {
    appEyebrow: "React Rehab",
    appTitle: "미션 러너",
    appSummary:
      "React 미션을 직접 구현하고 테스트와 화면 확인을 마치면 완료로 표시하세요.",
    navLabel: "미션",
    currentMission: "현재 미션",
    completed: "완료",
    markCompleted: "완료 표시",
    undoCompleted: "완료 취소",
    progressCompleted: "개 완료",
    requirements: "요구사항",
    manualVerification: "직접 확인하기",
    uiLabels: "UI 문구와 테스트 기준",
    uiLabelsDescription:
      "한국어 문구 또는 괄호 안의 기존 영어 문구를 사용할 수 있습니다. 예시 데이터와 옵션 값은 유지하세요.",
    referenceTitle: "목표 화면 시안",
    referenceDescription:
      "완성 후의 동작 예시입니다. 디자인은 자유롭게 구현하세요.",
    testCommand: "테스트 명령",
    copyCommand: "복사",
    commandCopied: "복사 완료",
    copyFailed: "복사하지 못했습니다. 명령을 직접 복사해 주세요.",
    targetFile: "대상 파일",
    missionWorkspace: "미션 작업 영역",
    missionDetails: "미션 상세",
    livePreview: "실시간 미리보기",
    exerciseSurface: "연습 화면",
    languageLabel: "언어",
    english: "English",
    korean: "한국어",
    noMissions: "설정된 미션이 없습니다."
  },
  missions: [
    {
      id: "filterable-list",
      title: "필터 가능한 목록",
      summary:
        "여행용 상품 목록에서 검색어와 카테고리로 원하는 상품을 찾을 수 있게 만드세요.",
      targetFile: "apps/web/src/missions/filterable-list/Exercise.tsx",
      requirements: [
        "검색창에 상품 이름을 입력하면 대소문자 구분 없이 일치하는 상품만 표시합니다.",
        "카테고리를 선택하면 해당 상품만 표시하고, 전체 카테고리는 제한을 해제합니다.",
        "검색어와 카테고리를 동시에 적용합니다.",
        "결과가 없으면 ‘일치하는 상품이 없습니다’를 표시합니다.",
        "원본 상품 배열은 변경하지 않습니다."
      ],
      uiLabels: [
        "상품 검색 (Search items)",
        "카테고리 (Category)",
        "일치하는 상품이 없습니다 (No items match)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/filterable-list/Exercise.ko.test.tsx",
      verification: [
        "검색에 대소문자를 섞어 입력해도 결과가 같습니다.",
        "검색어 mug와 의류(clothing)를 동시에 선택하면 빈 상태가 나타납니다.",
        "검색어를 지우고 전체 카테고리를 선택하면 상품 3개가 다시 나타납니다."
      ]
    },
    {
      id: "validated-modal-form",
      title: "검증이 있는 모달 폼",
      summary: "팀 연락처 목록에 새 연락처를 추가하는 모달을 만드세요.",
      targetFile: "apps/web/src/missions/validated-modal-form/Exercise.tsx",
      requirements: [
        "‘연락처 추가’를 누르면 접근 가능한 이름이 있는 ‘새 연락처’ 모달을 엽니다. 모든 입력에 접근 가능한 레이블을 연결합니다.",
        "이름·이메일은 텍스트, 직무는 선택(Designer, Engineer, PM), 시작일은 날짜, 초대 메일 발송은 체크박스로 입력합니다.",
        "이름은 공백 제거 후 2자 이상, 이메일은 공백 제거 후 유효한 형식이며 중복되지 않아야 합니다.",
        "직무와 시작일은 필수입니다. 시작일은 오늘 이후(오늘 포함)이며 초대 동의는 체크해야 합니다.",
        "잘못된 제출은 모달을 유지하고 필드별 오류를 표시합니다. 유효해진 필드의 오류만 지웁니다.",
        "유효한 제출은 React 상태에 연락처를 저장하고 모달을 닫으며 폼을 초기화합니다. 이름·이메일·직무·시작일을 목록에 표시합니다.",
        "취소 또는 Escape로 저장하지 않고 닫습니다. 실제 이메일 발송이나 서버 저장은 하지 않습니다."
      ],
      uiLabels: [
        "연락처 추가 (Add contact)",
        "새 연락처 (New contact)",
        "이름 (Name)",
        "이메일 (Email)",
        "직무 (Role)",
        "시작일 (Start date)",
        "초대 메일 발송 (Send invitation email)",
        "연락처 저장 (Save contact)",
        "취소 (Cancel)",
        "이름을 입력하세요 (Name is required)",
        "이름은 2자 이상이어야 합니다 (Name must be at least 2 characters)",
        "이메일을 입력하세요 (Email is required)",
        "올바른 이메일 주소를 입력하세요 (Enter a valid email address)",
        "이미 등록된 이메일입니다 (Email already exists)",
        "직무를 선택하세요 (Role is required)",
        "시작일을 입력하세요 (Start date is required)",
        "시작일은 과거일 수 없습니다 (Start date cannot be in the past)",
        "초대 메일 발송에 동의하세요 (Invitation consent is required)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.ko.test.tsx",
      verification: [
        "모달을 열고 빈 폼을 저장하면 필수 입력 오류가 모두 나타납니다.",
        "이름을 한 글자, 이메일을 잘못된 형식, 시작일을 어제 날짜로 입력하면 각각의 오류가 표시됩니다.",
        "이름만 올바르게 바꾸면 이름 오류만 사라집니다.",
        "유효한 값을 저장하면 연락처가 목록에 표시되고, 다시 열면 빈 폼입니다.",
        "같은 이메일로 다시 저장하면 모달이 열린 채 중복 오류가 표시됩니다.",
        "취소와 Escape로 닫았을 때 목록이 바뀌지 않습니다."
      ]
    },
    {
      id: "derived-state",
      title: "파생 상태",
      summary:
        "카페 장바구니의 총수량, 총가격, 선택한 상품 개수를 현재 데이터에서 계산하세요.",
      targetFile: "apps/web/src/missions/derived-state/Exercise.tsx",
      requirements: [
        "장바구니 행의 현재 수량을 합산해 총수량을 표시합니다.",
        "각 상품의 단가와 수량으로 총가격을 계산합니다.",
        "체크한 상품의 개수를 표시합니다.",
        "증가·감소 버튼으로 수량을 변경하면 합계를 즉시 갱신합니다. 수량은 0 미만이 될 수 없습니다.",
        "계산 가능한 합계는 별도 상태에 중복 저장하지 않습니다."
      ],
      uiLabels: [
        "총수량 (Total quantity)",
        "총가격 (Total price)",
        "선택한 상품 (Selected items)",
        "커피 원두 수량 증가 (Increase Coffee Beans)",
        "종이 필터 수량 감소 (Decrease Paper Filters)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/derived-state/Exercise.ko.test.tsx",
      verification: [
        "초기 총수량은 6, 총가격은 $74.00입니다.",
        "Coffee Beans와 Paper Filters를 체크하면 선택한 상품은 2개입니다.",
        "Coffee Beans를 한 개 늘리고 Paper Filters를 한 개 줄이면 총수량은 6, 총가격은 $90.00입니다.",
        "수량을 반복해서 줄여도 음수가 되지 않습니다."
      ]
    },
    {
      id: "api-error-handling",
      title: "API 에러 핸들링",
      summary:
        "프로필을 불러오는 화면에서 요청 중, 성공, 실패, 재시도 상태를 구분하세요.",
      targetFile: "apps/web/src/missions/api-error-handling/Exercise.tsx",
      requirements: [
        "‘프로필 불러오기’를 누르면 GET /api/profile을 호출합니다.",
        "실패 옵션을 켜면 GET /api/profile?fail=true를 호출합니다.",
        "요청 중에는 status 역할로 로딩 상태를 표시합니다.",
        "성공 시 응답의 이름·이메일·프로젝트를 표시합니다.",
        "실패 시 alert 역할로 오류를 표시합니다.",
        "재시도는 같은 요청 흐름을 사용합니다. 요청 시작 시 이전 오류를 지우고 성공하면 데이터로 대체합니다."
      ],
      uiLabels: [
        "프로필 불러오기 (Load profile)",
        "다음 요청 실패시키기 (Make next request fail)",
        "프로필 불러오는 중 (Loading profile)",
        "프로필을 불러오지 못했습니다 (Could not load profile)",
        "재시도 (Retry)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/api-error-handling/Exercise.ko.test.tsx",
      verification: [
        "프로필을 불러오면 로딩 상태가 먼저 보이고 Ada Lovelace 정보가 표시됩니다.",
        "실패 옵션을 켜고 요청하면 오류가 표시됩니다.",
        "실패 옵션을 끈 뒤 재시도하면 이전 오류가 즉시 사라지고 정보가 다시 표시됩니다."
      ]
    },
    {
      id: "crud-board",
      title: "CRUD 보드",
      summary:
        "카드를 추가하고 선택해 제목을 편집하거나 삭제할 수 있는 작은 작업 보드를 만드세요.",
      targetFile: "apps/web/src/missions/crud-board/Exercise.tsx",
      requirements: [
        "카드 제목을 입력하고 추가하면 선택 가능한 새 카드가 생성되고 입력창이 비워집니다.",
        "카드를 선택하면 편집창에 해당 카드의 제목이 나타납니다.",
        "저장하면 선택된 카드의 제목만 바뀝니다.",
        "삭제하면 해당 카드만 제거하고 선택을 초기화합니다.",
        "선택 해제는 카드 목록을 유지하며 편집창을 비웁니다.",
        "카드는 안정적인 ID로 구분하고 편집 중인 값과 저장된 목록을 분리합니다."
      ],
      uiLabels: [
        "카드 제목 (Card title)",
        "카드 추가 (Add card)",
        "선택한 카드 제목 (Selected card title)",
        "변경사항 저장 (Save changes)",
        "선택한 카드 삭제 (Delete selected)",
        "선택 해제 (Clear selection)",
        "선택한 카드 없음 (No card selected)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/crud-board/Exercise.ko.test.tsx",
      verification: [
        "Ship starter를 추가하면 카드가 생성되고 추가 입력창이 비워집니다.",
        "Write mission tests를 선택하고 제목을 수정한 뒤 저장하면 해당 카드만 바뀝니다.",
        "선택한 카드를 삭제하면 다른 카드는 유지됩니다.",
        "다른 카드를 선택했다가 선택 해제하면 목록은 그대로이고 편집창이 비워집니다."
      ]
    },
    {
      id: "performance-pass",
      title: "성능 개선 패스",
      summary:
        "프로젝트 검색 기능은 유지하면서 밀도 전환 시 불필요하게 반복되는 비용이 큰 필터 계산을 줄이세요.",
      targetFile: "apps/web/src/missions/performance-pass/Exercise.tsx",
      requirements: [
        "프로젝트 이름으로 필터링하는 기존 동작을 유지합니다.",
        "검색어가 변경되면 필터 계산을 다시 실행합니다.",
        "밀도 전환처럼 검색과 무관한 상태 변경에서는 비싼 필터 계산을 반복하지 않습니다.",
        "실제 계산 횟수를 화면에 유지합니다."
      ],
      uiLabels: [
        "프로젝트 검색 (Filter projects)",
        "밀도 전환 (Toggle density)",
        "계산 횟수 (Calculation runs)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/performance-pass/Exercise.ko.test.tsx",
      verification: [
        "deck을 검색하면 Deck Builder가 표시됩니다.",
        "계산 횟수를 확인한 뒤 밀도만 여러 번 전환해도 횟수는 바뀌지 않습니다.",
        "검색어를 다시 변경하면 필터 결과와 계산 횟수가 갱신됩니다."
      ]
    },
    {
      id: "debounced-search",
      title: "디바운스 검색",
      summary:
        "타이핑할 때마다 검색 API를 호출하는 초기 코드의 요청 횟수를 줄이세요.",
      targetFile: "apps/web/src/missions/debounced-search/Exercise.tsx",
      requirements: [
        "검색창에는 입력한 글자를 즉시 표시합니다.",
        "마지막 입력 후 300ms 동안 추가 입력이 없을 때 GET /api/search?q=<query>를 호출합니다.",
        "빈 문자열이나 공백만 입력하면 요청하지 않고 결과를 비웁니다.",
        "입력을 지우거나 언마운트하면 예약 요청을 취소합니다.",
        "이전 응답이 최신 결과를 덮지 않게 하고 실제 요청 횟수를 표시합니다."
      ],
      uiLabels: ["검색 결과 (Results)", "요청 횟수 (Request count)"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/debounced-search/Exercise.ko.test.tsx",
      verification: [
        "deck을 빠르게 입력하면 입력은 즉시 표시되고 300ms 후 요청이 한 번 발생합니다.",
        "대기 중 검색어를 지우면 요청하지 않습니다.",
        "요청 도중 검색어를 route로 바꾸면 이전 응답이 결과를 덮지 않습니다.",
        "검색어를 지운 뒤 이전 응답이 도착해도 결과는 비어 있습니다."
      ]
    },
    {
      id: "throttled-scroll",
      title: "스로틀 스크롤",
      summary:
        "문서의 스크롤 진행률을 매 이벤트마다 갱신하는 초기 코드를 개선하세요.",
      targetFile: "apps/web/src/missions/throttled-scroll/Exercise.tsx",
      requirements: [
        "첫 스크롤 이벤트는 즉시 진행률을 표시합니다.",
        "진행률은 스크롤 위치를 스크롤 가능한 거리로 나눈 백분율을 정수로 반올림합니다.",
        "연속 스크롤 중에는 최소 100ms 간격으로 갱신하고 구간 마지막 위치를 반영합니다.",
        "언마운트 시 예약 갱신을 취소하고 실제 갱신 횟수를 표시합니다."
      ],
      uiLabels: [
        "스크롤 문서 (Scrollable article)",
        "스크롤 진행률 (Scroll progress)",
        "갱신 횟수 (Update count)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.ko.test.tsx",
      verification: [
        "첫 스크롤은 즉시 진행률에 반영됩니다.",
        "100ms 안에 연속으로 스크롤하면 중간 갱신이 제한됩니다.",
        "스크롤을 멈춘 뒤 마지막 위치가 진행률에 반영됩니다."
      ]
    },
    {
      id: "animation-frame",
      title: "애니메이션 프레임",
      summary: "드래그할 때마다 좌표를 갱신하는 초기 코드를 개선하세요.",
      targetFile: "apps/web/src/missions/animation-frame/Exercise.tsx",
      requirements: [
        "드래그 중에만 처음 잡은 지점 기준 상대 좌표를 추적합니다.",
        "requestAnimationFrame으로 프레임당 최대 한 번 최신 좌표를 반영합니다.",
        "포인터를 놓으면 예약 프레임 전이라도 최종 위치를 유지합니다.",
        "포인터 취소 시 미반영 이동을 버리고, 취소 또는 언마운트 시 예약 프레임을 취소합니다.",
        "실제 갱신 횟수를 유지합니다."
      ],
      uiLabels: [
        "드래그 영역 (Drag surface)",
        "위치 (Position)",
        "갱신 횟수 (Update count)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.ko.test.tsx",
      verification: [
        "빠르게 드래그하면 프레임당 갱신은 최대 한 번이고 마지막 좌표가 표시됩니다.",
        "프레임 실행 전에 포인터를 놓아도 마지막 위치가 유지됩니다.",
        "포인터를 취소하면 미반영 좌표는 버리고, 드래그를 끝낸 뒤에는 이동해도 위치가 바뀌지 않습니다."
      ]
    },
    {
      id: "concurrent-rendering",
      title: "동시성 렌더링",
      summary:
        "1,200개 행을 렌더링하는 초기 코드에서 검색 입력과 카테고리 전환의 응답성을 개선하세요.",
      targetFile: "apps/web/src/missions/concurrent-rendering/Exercise.tsx",
      requirements: [
        "검색 입력을 즉시 표시하고 느린 목록에는 useDeferredValue를 적용합니다.",
        "카테고리 전환은 useTransition으로 처리하여 입력을 막지 않습니다.",
        "이전 검색 결과 표시 상태와 카테고리 전환 대기 상태를 구분하고 모두 완료되면 ‘준비 완료’를 표시합니다.",
        "비싼 목록 컴포넌트를 분리하고 메모이제이션합니다. 1,200개 행의 데이터와 인위적인 연산 비용은 유지합니다.",
        "모든 업데이트 완료 후 검색어와 카테고리에 맞는 결과만 표시합니다."
      ],
      uiLabels: [
        "디자인 (Design)",
        "검색 결과 (Results)",
        "렌더링 상태 (Render status)",
        "준비 완료 (Ready)"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.ko.test.tsx",
      verification: [
        "Item 42를 빠르게 입력해도 입력창은 즉시 반영됩니다.",
        "이전 검색 결과가 표시되는 중에는 지연 상태를 확인할 수 있습니다.",
        "디자인 카테고리로 전환하면 대기 상태와 최종 Design Item 42 결과를 확인할 수 있습니다.",
        "두 작업이 모두 완료되면 준비 완료가 표시됩니다."
      ]
    }
  ]
};
