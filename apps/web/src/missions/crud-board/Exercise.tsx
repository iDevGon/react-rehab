import { useExerciseText } from "../exerciseLocale";

const starterCards = [
  { id: 1, title: "Write mission tests" },
  { id: 2, title: "Review behavior" }
];

export default function Exercise() {
  const text = useExerciseText();
  return (
    <section aria-labelledby="board-title">
      <h2 id="board-title">{text("Practice Board", "작업 보드")}</h2>

      <form>
        <label htmlFor="card-title">{text("Card title", "카드 제목")}</label>
        <input id="card-title" name="title" />
        <button type="button">{text("Add card", "카드 추가")}</button>
      </form>

      <ul aria-label={text("Board cards", "카드 목록")}>
        {starterCards.map((card) => (
          <li key={card.id}>
            <button type="button">{card.title}</button>
          </li>
        ))}
      </ul>

      <section aria-labelledby="selected-card-title">
        <h3 id="selected-card-title">{text("Selected card", "선택한 카드")}</h3>
        <p>{text("No card selected.", "선택한 카드 없음")}</p>
        <label htmlFor="selected-title">
          {text("Selected card title", "선택한 카드 제목")}
        </label>
        <input id="selected-title" name="selectedTitle" />
        <button type="button">{text("Save changes", "변경사항 저장")}</button>
        <button type="button">
          {text("Delete selected", "선택한 카드 삭제")}
        </button>
        <button type="button">{text("Clear selection", "선택 해제")}</button>
      </section>
    </section>
  );
}
