import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { renderKorean as render } from "../../test/renderKorean";
import Exercise from "./Exercise";

describe("derived-state 미션", () => {
  test("장바구니의 총수량과 총가격을 표시한다", () => {
    render(<Exercise />);

    expect(
      screen.getByText(/^(?:Total quantity: 6|총수량: 6)$/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^(?:Total price: \$74\.00|총가격: \$74\.00)$/i)
    ).toBeInTheDocument();
  });

  test("체크한 상품의 개수를 계산한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(screen.getByRole("checkbox", { name: /coffee beans/i }));
    await user.click(screen.getByRole("checkbox", { name: /paper filters/i }));

    expect(
      screen.getByText(/^(?:Selected items: 2|선택한 상품: 2)$/i)
    ).toBeInTheDocument();
  });

  test("수량 변경 시 합계를 갱신한다", async () => {
    const user = userEvent.setup();

    render(<Exercise />);

    await user.click(
      screen.getByRole("button", {
        name: /(?:increase coffee beans|커피 원두 수량 증가)/i
      })
    );
    await user.click(
      screen.getByRole("button", {
        name: /(?:decrease paper filters|종이 필터 수량 감소)/i
      })
    );

    expect(
      screen.getByText(/^(?:Total quantity: 6|총수량: 6)$/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^(?:Total price: \$90\.00|총가격: \$90\.00)$/i)
    ).toBeInTheDocument();
  });
});
