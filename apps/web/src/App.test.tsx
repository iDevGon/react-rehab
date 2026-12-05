import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, '', '/');
});
afterEach(cleanup);

describe('미션 러너', () => {
  test('한국어로 시작하고 영어로 전환한다', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByRole('heading', { name: '미션 러너' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: '필터 가능한 목록' })
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(
      screen.getByRole('heading', { name: 'Mission Runner' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Filterable List' })
    ).toBeInTheDocument();
  });

  test('미션 URL과 완료 상태는 다시 열어도 유지된다', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('link', { name: /검증이 있는 모달 폼/ }));
    expect(location.pathname).toBe('/missions/validated-modal-form');
    await user.click(screen.getByRole('button', { name: '완료 표시' }));
    unmount();
    render(<App />);
    expect(
      screen.getByRole('heading', { name: '검증이 있는 모달 폼' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '완료 취소' })
    ).toBeInTheDocument();
    expect(screen.getByText('1 / 10개 완료')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '완료 취소' }));
    expect(
      screen.getByRole('button', { name: '완료 표시' })
    ).toBeInTheDocument();
  });
  test('직접 URL로 미션을 열고 뒤로 이동할 수 있다', async () => {
    history.replaceState(null, '', '/missions/derived-state');
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByRole('heading', { name: '파생 상태' })
    ).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /필터 가능한 목록/ }));
    act(() => {
      history.replaceState(null, '', '/missions/derived-state');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(
      screen.getByRole('heading', { name: '파생 상태' })
    ).toBeInTheDocument();
  });

  test('언어 전환에 맞춰 테스트 명령과 목표 시안을 바꾼다', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    expect(screen.getByText(/Exercise.ko.test.tsx/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /목표 화면 시안/ })).toHaveAttribute(
      'src',
      '/mission-previews/ko/filterable-list.svg'
    );
    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByText(/Exercise.en.test.tsx/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Target screen/ })).toHaveAttribute(
      'src',
      '/mission-previews/en/filterable-list.svg'
    );
    unmount();
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'Mission Runner' })
    ).toBeInTheDocument();
  });
  test.each([
    [
      'filterable-list',
      '여행용 상품 목록',
      'Trip Inventory',
      '상품 검색',
      'Search items'
    ],
    [
      'validated-modal-form',
      '팀 연락처',
      'Team Contacts',
      '연락처 추가',
      'Add contact'
    ],
    [
      'derived-state',
      '카페 장바구니',
      'Cafe Cart',
      '장바구니 상품',
      'Cart items'
    ],
    [
      'api-error-handling',
      '프로필 불러오기',
      'Profile Loader',
      '재시도',
      'Retry'
    ],
    ['crud-board', '작업 보드', 'Practice Board', '카드 추가', 'Add card'],
    [
      'performance-pass',
      '프로젝트 필터',
      'Project Search',
      '밀도 전환',
      'Toggle density'
    ],
    [
      'debounced-search',
      '프로젝트 찾기',
      'Project Finder',
      '요청 횟수',
      'Request count'
    ],
    [
      'throttled-scroll',
      '읽기 진행률',
      'Reading Progress',
      '스크롤 진행률',
      'Scroll progress'
    ],
    [
      'animation-frame',
      '드래그 미리보기',
      'Drag Preview',
      '드래그 영역',
      'Drag surface'
    ],
    [
      'concurrent-rendering',
      '큰 목록 검색',
      'Large Catalog',
      '렌더링 상태',
      'Render status'
    ]
  ])('%s의 연습 화면이 선택한 언어를 사용한다', async (id, korean, english, koreanLabel, englishLabel) => {
    history.replaceState(null, '', `/missions/${id}`);
    const user = userEvent.setup();
    render(<App />);
    const preview = within(screen.getByRole('region', { name: '연습 화면' }));
    expect(preview.getByRole('heading', { name: korean })).toBeInTheDocument();
    expect(
      preview.queryByRole('heading', { name: english })
    ).not.toBeInTheDocument();
    expect(
      preview.queryByLabelText(koreanLabel) ?? preview.queryByText(koreanLabel)
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(preview.getByRole('heading', { name: english })).toBeInTheDocument();
    expect(
      preview.queryByLabelText(englishLabel) ??
        preview.queryByText(englishLabel)
    ).toBeInTheDocument();
  });
  test('현재 미션과 언어의 테스트 명령을 복사한다', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: '복사' }));
    expect(await navigator.clipboard.readText()).toBe(
      'pnpm --filter @react-rehab/web test src/missions/filterable-list/Exercise.ko.test.tsx'
    );
    expect(
      screen.getByRole('button', { name: '복사 완료' })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /검증이 있는 모달 폼/ }));
    await user.click(screen.getByRole('button', { name: 'English' }));
    await user.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await navigator.clipboard.readText()).toBe(
      'pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.en.test.tsx'
    );
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });
});
