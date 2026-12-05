import { useExerciseText } from "../exerciseLocale";

const cartItems = [
  { id: 1, name: "Coffee Beans", price: 18.5, quantity: 1 },
  { id: 2, name: "Pour-over Kettle", price: 24, quantity: 2 },
  { id: 3, name: "Paper Filters", price: 2.5, quantity: 3 }
];

const koreanItemNames: Record<string, string> = {
  "Coffee Beans": "커피 원두",
  "Pour-over Kettle": "드립 주전자",
  "Paper Filters": "종이 필터"
};

export default function Exercise() {
  const text = useExerciseText();
  return (
    <section aria-labelledby="cart-title">
      <h2 id="cart-title">{text("Cafe Cart", "카페 장바구니")}</h2>

      <ul aria-label={text("Cart items", "장바구니 상품")}>
        {cartItems.map((item) => (
          <li key={item.id}>
            <label>
              <input type="checkbox" />
              {item.name}
            </label>
            <span>
              {text("Quantity: ", "수량: ")}
              {item.quantity}
            </span>
            <span>
              {text(" Price: ", " 가격: ")}${item.price.toFixed(2)}
            </span>
            <button
              type="button"
              aria-label={text(
                `Decrease ${item.name}`,
                `${koreanItemNames[item.name]} 수량 감소`
              )}
            >
              -
            </button>
            <button
              type="button"
              aria-label={text(
                `Increase ${item.name}`,
                `${koreanItemNames[item.name]} 수량 증가`
              )}
            >
              +
            </button>
          </li>
        ))}
      </ul>

      <p>{text("Total quantity: 0", "총수량: 0")}</p>
      <p>{text("Total price: $0.00", "총가격: $0.00")}</p>
      <p>{text("Selected items: 0", "선택한 상품: 0")}</p>
    </section>
  );
}
