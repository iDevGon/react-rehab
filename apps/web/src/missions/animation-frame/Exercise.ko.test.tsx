import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { renderKorean as render } from '../../test/renderKorean';
import Exercise from './Exercise';

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('PointerEvent', MouseEvent);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('포인터 이동을 프레임당 한 번 반영하고 마지막 좌표를 유지한다', () => {
  render(<Exercise />);
  const area = screen.getByLabelText(/^(?:Drag surface|드래그 영역)$/i);
  fireEvent.pointerDown(area, { clientX: 0, clientY: 0 });
  fireEvent.pointerMove(area, { clientX: 10, clientY: 20 });
  fireEvent.pointerMove(area, { clientX: 30, clientY: 40 });
  expect(
    screen.getByLabelText(/^(?:Update count|갱신 횟수)$/i)
  ).toHaveTextContent(/^0$/);
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText(/^(?:Position|위치)$/i)).toHaveTextContent(
    '30, 40'
  );
  expect(
    screen.getByLabelText(/^(?:Update count|갱신 횟수)$/i)
  ).toHaveTextContent(/^1$/);
  fireEvent.pointerUp(area, { clientX: 30, clientY: 40 });
  fireEvent.pointerMove(area, { clientX: 80, clientY: 90 });
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText(/^(?:Position|위치)$/i)).toHaveTextContent(
    '30, 40'
  );
});

test('언마운트에서 예약 프레임을 취소한다', () => {
  const cancel = vi.spyOn(window, 'cancelAnimationFrame');
  const { unmount } = render(<Exercise />);
  const area = screen.getByLabelText(/^(?:Drag surface|드래그 영역)$/i);
  fireEvent.pointerDown(area);
  fireEvent.pointerMove(area, { clientX: 10, clientY: 20 });
  unmount();
  expect(cancel).toHaveBeenCalled();
});

test('프레임 실행 전에 놓아도 최종 위치를 유지한다', () => {
  render(<Exercise />);
  const area = screen.getByLabelText(/^(?:Drag surface|드래그 영역)$/i);
  fireEvent.pointerDown(area, { clientX: 0, clientY: 0 });
  fireEvent.pointerMove(area, { clientX: 40, clientY: 50 });
  fireEvent.pointerUp(area, { clientX: 40, clientY: 50 });
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText(/^(?:Position|위치)$/i)).toHaveTextContent(
    '40, 50'
  );
});

test('포인터 취소 시 예약 이동을 취소한다', () => {
  render(<Exercise />);
  const area = screen.getByLabelText(/^(?:Drag surface|드래그 영역)$/i);
  fireEvent.pointerDown(area);
  fireEvent.pointerMove(area, { clientX: 40, clientY: 50 });
  fireEvent.pointerCancel(area);
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText(/^(?:Position|위치)$/i)).toHaveTextContent(
    '0, 0'
  );
});
