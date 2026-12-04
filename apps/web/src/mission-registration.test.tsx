import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "./App";

test.each([
  ["Debounced Search", "디바운스 검색"],
  ["Throttled Scroll", "스로틀 스크롤"],
  ["Animation Frame", "애니메이션 프레임"],
  ["Concurrent Rendering", "동시성 렌더링"]
])("opens %s in both languages", async (english, korean) => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: new RegExp(english) }));
  expect(screen.getByRole("heading", { name: english })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /Korean/i }));
  expect(screen.getByRole("heading", { name: korean })).toBeInTheDocument();
});
