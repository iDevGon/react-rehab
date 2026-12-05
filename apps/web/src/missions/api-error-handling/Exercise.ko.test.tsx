import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import { renderKorean as render } from "../../test/renderKorean";
import Exercise from "./Exercise";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("api-error-handling 미션", () => {
  test("요청 중 로딩 상태를 표시한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole("button", { name: /(?:load profile|프로필 불러오기)/i })
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      /(?:loading profile|프로필 불러오는 중)/i
    );
  });

  test("프로필 API를 호출한다", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(window, "fetch");

    render(<Exercise />);

    await user.click(
      screen.getByRole("button", { name: /(?:load profile|프로필 불러오기)/i })
    );

    expect(fetchSpy).toHaveBeenCalledWith("/api/profile");
  });

  test("성공 응답의 데이터를 표시한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole("button", { name: /(?:load profile|프로필 불러오기)/i })
    );

    expect(
      await screen.findByText("Ada Lovelace", undefined, { timeout: 300 })
    ).toBeInTheDocument();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
    expect(screen.getByText("analytical-engine")).toBeInTheDocument();
  });

  test("오류를 표시하고 재시도에 성공한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole("checkbox", {
        name: /(?:make next request fail|다음 요청 실패시키기)/i
      })
    );
    await user.click(
      screen.getByRole("button", { name: /(?:load profile|프로필 불러오기)/i })
    );

    expect(
      await screen.findByRole("alert", undefined, { timeout: 300 })
    ).toHaveTextContent(
      /(?:could not load profile|프로필을 불러오지 못했습니다)/i
    );

    await user.click(
      screen.getByRole("checkbox", {
        name: /(?:make next request fail|다음 요청 실패시키기)/i
      })
    );
    await user.click(screen.getByRole("button", { name: /(?:retry|재시도)/i }));

    expect(
      await screen.findByText("Ada Lovelace", undefined, { timeout: 300 })
    ).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  test("새 요청 전에 이전 오류를 지운다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole("checkbox", {
        name: /(?:make next request fail|다음 요청 실패시키기)/i
      })
    );
    await user.click(
      screen.getByRole("button", { name: /(?:load profile|프로필 불러오기)/i })
    );
    expect(
      await screen.findByRole("alert", undefined, { timeout: 300 })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("checkbox", {
        name: /(?:make next request fail|다음 요청 실패시키기)/i
      })
    );
    await user.click(screen.getByRole("button", { name: /(?:retry|재시도)/i }));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      /(?:loading profile|프로필 불러오는 중)/i
    );
  });
});
