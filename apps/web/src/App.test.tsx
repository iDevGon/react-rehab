import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, "", "/");
});
afterEach(cleanup);

describe("미션 러너", () => {
  test("한국어로 시작하고 영어로 전환한다", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "미션 러너" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "필터 가능한 목록" })
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(
      screen.getByRole("heading", { name: "Mission Runner" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Filterable List" })
    ).toBeInTheDocument();
  });

  test("미션 URL과 완료 상태는 다시 열어도 유지된다", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole("link", { name: /검증이 있는 모달 폼/ }));
    expect(location.pathname).toBe("/missions/validated-modal-form");
    await user.click(screen.getByRole("button", { name: "완료 표시" }));
    unmount();
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "검증이 있는 모달 폼" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "완료 취소" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 / 10개 완료")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "완료 취소" }));
    expect(
      screen.getByRole("button", { name: "완료 표시" })
    ).toBeInTheDocument();
  });
  test("직접 URL로 미션을 열고 뒤로 이동할 수 있다", async () => {
    history.replaceState(null, "", "/missions/derived-state");
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "파생 상태" })
    ).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /필터 가능한 목록/ }));
    act(() => {
      history.replaceState(null, "", "/missions/derived-state");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(
      screen.getByRole("heading", { name: "파생 상태" })
    ).toBeInTheDocument();
  });

  test("언어 전환에 맞춰 테스트 명령과 목표 시안을 바꾼다", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    expect(screen.getByText(/Exercise.ko.test.tsx/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /목표 화면 시안/ })).toHaveAttribute(
      "src",
      "/mission-previews/ko/filterable-list.svg"
    );
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(screen.getByText(/Exercise.en.test.tsx/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Target screen/ })).toHaveAttribute(
      "src",
      "/mission-previews/en/filterable-list.svg"
    );
    unmount();
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Mission Runner" })
    ).toBeInTheDocument();
  });
});
