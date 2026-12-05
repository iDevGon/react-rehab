import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { renderKorean as render } from "../../test/renderKorean";
import Exercise from "./Exercise";

describe("performance-pass 미션", () => {
  test("프로젝트 목록을 필터링한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.type(
      screen.getByLabelText(/(?:filter projects|프로젝트 검색)/i),
      "deck"
    );

    expect(screen.getByText("Deck Builder")).toBeInTheDocument();
    expect(screen.queryByText("Route Planner")).not.toBeInTheDocument();
  });

  test("관련 없는 화면 상태 변경 시 필터 계산을 반복하지 않는다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    const initialRuns = screen.getByLabelText(
      /(?:calculation runs|계산 횟수)/i
    ).textContent;

    await user.click(
      screen.getByRole("button", { name: /(?:toggle density|밀도 전환)/i })
    );

    expect(
      screen.getByLabelText(/(?:calculation runs|계산 횟수)/i)
    ).toHaveTextContent(initialRuns ?? "");
  });
});
