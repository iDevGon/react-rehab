import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import Exercise from "./Exercise";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test("updates immediately and commits only the latest scroll position after 100 ms", () => {
  render(<Exercise />);
  const region = screen.getByRole("region", { name: "Scrollable article" });
  Object.defineProperties(region, {
    scrollHeight: { value: 1000 },
    clientHeight: { value: 200 }
  });
  const scroll = (scrollTop: number) =>
    fireEvent.scroll(region, { target: { scrollTop } });
  scroll(80);
  expect(screen.getByLabelText("Scroll progress")).toHaveTextContent("10%");
  scroll(160);
  scroll(400);
  expect(screen.getByLabelText("Update count")).toHaveTextContent(/^1$/);
  act(() => vi.advanceTimersByTime(99));
  expect(screen.getByLabelText("Scroll progress")).toHaveTextContent("10%");
  act(() => vi.advanceTimersByTime(1));
  expect(screen.getByLabelText("Scroll progress")).toHaveTextContent("50%");
  expect(screen.getByLabelText("Update count")).toHaveTextContent(/^2$/);
});

test("cleans up the trailing update on unmount", () => {
  const { unmount } = render(<Exercise />);
  const region = screen.getByRole("region", { name: "Scrollable article" });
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
