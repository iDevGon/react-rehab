import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { renderKorean as render } from "../../test/renderKorean";
import Exercise from "./Exercise";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test("즉시 갱신하고 100ms 후 최신 위치만 반영한다", () => {
  render(<Exercise />);
  const region = screen.getByRole("region", {
    name: /^(?:Scrollable article|스크롤 문서)$/i
  });
  Object.defineProperties(region, {
    scrollHeight: { value: 1000 },
    clientHeight: { value: 200 }
  });
  const scroll = (scrollTop: number) =>
    fireEvent.scroll(region, { target: { scrollTop } });
  scroll(80);
  expect(
    screen.getByLabelText(/^(?:Scroll progress|스크롤 진행률)$/i)
  ).toHaveTextContent("10%");
  scroll(160);
  scroll(400);
  expect(
    screen.getByLabelText(/^(?:Update count|갱신 횟수)$/i)
  ).toHaveTextContent(/^1$/);
  act(() => vi.advanceTimersByTime(99));
  expect(
    screen.getByLabelText(/^(?:Scroll progress|스크롤 진행률)$/i)
  ).toHaveTextContent("10%");
  act(() => vi.advanceTimersByTime(1));
  expect(
    screen.getByLabelText(/^(?:Scroll progress|스크롤 진행률)$/i)
  ).toHaveTextContent("50%");
  expect(
    screen.getByLabelText(/^(?:Update count|갱신 횟수)$/i)
  ).toHaveTextContent(/^2$/);
});

test("언마운트 시 마지막 예약 갱신을 취소한다", () => {
  const { unmount } = render(<Exercise />);
  const region = screen.getByRole("region", {
    name: /^(?:Scrollable article|스크롤 문서)$/i
  });
  Object.defineProperties(region, {
    scrollHeight: { value: 1000 },
    clientHeight: { value: 200 }
  });
  fireEvent.scroll(region, { target: { scrollTop: 80 } });
  fireEvent.scroll(region, { target: { scrollTop: 400 } });
  expect(vi.getTimerCount()).toBeGreaterThan(0);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
