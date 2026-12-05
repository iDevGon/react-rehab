import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
import Exercise from './Exercise';

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
    const query = new URL(String(url), 'http://localhost').searchParams.get(
      'q'
    );
    return new Response(JSON.stringify([query]));
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test('마지막 입력 300ms 후 요청하고 최신 결과를 표시한다', async () => {
  render(<Exercise />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: 'd' } });
  await act(() => vi.advanceTimersByTimeAsync(200));
  fireEvent.change(input, { target: { value: 'deck' } });
  expect(input).toHaveValue('deck');
  await act(() => vi.advanceTimersByTimeAsync(299));
  expect(fetch).not.toHaveBeenCalled();
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(
    screen.getByRole('list', { name: /^(?:Results|검색 결과)$/i })
  ).toHaveTextContent('deck');
  expect(
    screen.getByLabelText(/^(?:Request count|요청 횟수)$/i)
  ).toHaveTextContent(/^1$/);
});

test('입력 삭제 또는 언마운트 시 예약 요청을 취소한다', async () => {
  const { unmount } = render(<Exercise />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: 'deck' } });
  fireEvent.change(input, { target: { value: '' } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: 'route' } });
  unmount();
  await act(() => vi.advanceTimersByTimeAsync(300));
  expect(fetch).not.toHaveBeenCalled();
});

test('최신 응답 이후 도착한 오래된 응답을 무시한다', async () => {
  let resolveOld: (response: Response) => void = () => {};
  vi.mocked(fetch).mockImplementationOnce(
    () =>
      new Promise<Response>((resolve) => {
        resolveOld = resolve;
      })
  );
  render(<Exercise />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: 'deck' } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  fireEvent.change(input, { target: { value: 'route' } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  await act(async () => resolveOld(new Response(JSON.stringify(['deck']))));
  expect(
    screen.getByRole('list', { name: /^(?:Results|검색 결과)$/i })
  ).toHaveTextContent('route');
  expect(
    screen.getByRole('list', { name: /^(?:Results|검색 결과)$/i })
  ).not.toHaveTextContent('deck');
});
