import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import Exercise from "./Exercise";

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
    const query = new URL(String(url), "http://localhost").searchParams.get(
      "q"
    );
    return new Response(JSON.stringify([query]));
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test("waits 300 ms after the last keystroke and displays the latest results", async () => {
  render(<Exercise />);
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, { target: { value: "d" } });
  await act(() => vi.advanceTimersByTimeAsync(200));
  fireEvent.change(input, { target: { value: "deck" } });
  expect(input).toHaveValue("deck");
  await act(() => vi.advanceTimersByTimeAsync(299));
  expect(fetch).not.toHaveBeenCalled();
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("list", { name: "Results" })).toHaveTextContent(
    "deck"
  );
  expect(screen.getByLabelText("Request count")).toHaveTextContent(/^1$/);
});

test("clearing or unmounting cancels scheduled requests", async () => {
  const { unmount } = render(<Exercise />);
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, { target: { value: "deck" } });
  fireEvent.change(input, { target: { value: "" } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: "route" } });
  unmount();
  await act(() => vi.advanceTimersByTimeAsync(300));
  expect(fetch).not.toHaveBeenCalled();
});

test("ignores an older response arriving after the latest response", async () => {
  let resolveOld: (response: Response) => void = () => {};
  vi.mocked(fetch).mockImplementationOnce(
    () =>
      new Promise<Response>((resolve) => {
        resolveOld = resolve;
      })
  );
  render(<Exercise />);
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, { target: { value: "deck" } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  fireEvent.change(input, { target: { value: "route" } });
  await act(() => vi.advanceTimersByTimeAsync(300));
  await act(async () => resolveOld(new Response(JSON.stringify(["deck"]))));
  expect(screen.getByRole("list", { name: "Results" })).toHaveTextContent(
    "route"
  );
  expect(screen.getByRole("list", { name: "Results" })).not.toHaveTextContent(
    "deck"
  );
});
