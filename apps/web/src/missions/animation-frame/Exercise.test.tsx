import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import Exercise from "./Exercise";

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("PointerEvent", MouseEvent);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("coalesces pointer moves into one frame and keeps the last coordinates", () => {
  render(<Exercise />);
  const area = screen.getByLabelText("Drag surface");
  fireEvent.pointerDown(area, { clientX: 0, clientY: 0 });
  fireEvent.pointerMove(area, { clientX: 10, clientY: 20 });
  fireEvent.pointerMove(area, { clientX: 30, clientY: 40 });
  expect(screen.getByLabelText("Update count")).toHaveTextContent(/^0$/);
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText("Position")).toHaveTextContent("30, 40");
  expect(screen.getByLabelText("Update count")).toHaveTextContent(/^1$/);
  fireEvent.pointerUp(area, { clientX: 30, clientY: 40 });
  fireEvent.pointerMove(area, { clientX: 80, clientY: 90 });
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText("Position")).toHaveTextContent("30, 40");
});

test("cancels a pending frame on unmount", () => {
  const cancel = vi.spyOn(window, "cancelAnimationFrame");
  const { unmount } = render(<Exercise />);
  const area = screen.getByLabelText("Drag surface");
  fireEvent.pointerDown(area);
  fireEvent.pointerMove(area, { clientX: 10, clientY: 20 });
  unmount();
  expect(cancel).toHaveBeenCalled();
});

test("keeps the final drag position on release before a frame runs", () => {
  render(<Exercise />);
  const area = screen.getByLabelText("Drag surface");
  fireEvent.pointerDown(area, { clientX: 0, clientY: 0 });
  fireEvent.pointerMove(area, { clientX: 40, clientY: 50 });
  fireEvent.pointerUp(area, { clientX: 40, clientY: 50 });
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText("Position")).toHaveTextContent("40, 50");
});

test("cancels pending movement on pointer cancel", () => {
  render(<Exercise />);
  const area = screen.getByLabelText("Drag surface");
  fireEvent.pointerDown(area);
  fireEvent.pointerMove(area, { clientX: 40, clientY: 50 });
  fireEvent.pointerCancel(area);
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByLabelText("Position")).toHaveTextContent("0, 0");
});
