import { useMemo, useState } from "react";

const inventory = [
  { id: 1, name: "Atlas Jacket", category: "clothing" },
  { id: 2, name: "Trail Mug", category: "gear" },
  { id: 3, name: "Field Notebook", category: "stationery" }
];

export default function Exercise() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(
    () =>
      inventory.filter(({ name, category: inventoryCategory }) => {
        const keywordCondition = name
          .toLocaleLowerCase()
          .includes(keyword.toLowerCase().trim());
        const categoryCondition =
          category === "all" || category === inventoryCategory;

        return keywordCondition && categoryCondition;
      }),
    [keyword, category]
  );

  return (
    <section aria-labelledby="filterable-list-title">
      <h2 id="filterable-list-title">Trip Inventory</h2>

      <div>
        <label htmlFor="item-search">Search items</label>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          id="item-search"
          name="search"
          type="search"
        />
      </div>

      <div>
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All categories</option>1
          <option value="clothing">Clothing</option>
          <option value="gear">Gear</option>
          <option value="stationery">Stationery</option>
        </select>
      </div>
      {filtered.length ? (
        <ul aria-label="Inventory results">
          {filtered.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              <span> {item.category}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>No items match</p>
      )}
    </section>
  );
}
