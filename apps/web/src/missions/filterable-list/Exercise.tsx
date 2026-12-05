import { useExerciseText } from "../exerciseLocale";

const inventory = [
  { id: 1, name: "Atlas Jacket", category: "clothing" },
  { id: 2, name: "Trail Mug", category: "gear" },
  { id: 3, name: "Field Notebook", category: "stationery" }
];

export default function Exercise() {
  const text = useExerciseText();
  return (
    <section aria-labelledby="filterable-list-title">
      <h2 id="filterable-list-title">
        {text("Trip Inventory", "여행용 상품 목록")}
      </h2>

      <div>
        <label htmlFor="item-search">{text("Search items", "상품 검색")}</label>
        <input id="item-search" name="search" type="search" />
      </div>

      <div>
        <label htmlFor="category-filter">{text("Category", "카테고리")}</label>
        <select id="category-filter" name="category">
          <option value="all">{text("All categories", "전체 카테고리")}</option>
          <option value="clothing">{text("Clothing", "의류")}</option>
          <option value="gear">{text("Gear", "장비")}</option>
          <option value="stationery">{text("Stationery", "문구")}</option>
        </select>
      </div>

      <ul aria-label={text("Inventory results", "상품 검색 결과")}>
        {inventory.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <span>
              {" "}
              {item.category === "clothing"
                ? text("clothing", "의류")
                : item.category === "gear"
                  ? text("gear", "장비")
                  : text("stationery", "문구")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
