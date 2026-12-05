import { useState } from "react";
import { useExerciseText } from "../exerciseLocale";

export default function Exercise() {
  const text = useExerciseText();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [requests, setRequests] = useState(0);

  async function search(value: string) {
    if (!value.trim()) {
      setResults([]);
      return;
    }
    setRequests((count) => count + 1);
    const response = await fetch(`/api/search?q=${encodeURIComponent(value)}`);
    setResults(await response.json());
  }

  return (
    <section aria-labelledby="debounce-title">
      <h2 id="debounce-title">{text("Project Finder", "프로젝트 찾기")}</h2>
      <label htmlFor="debounce-query">
        {text("Search projects", "프로젝트 검색")}
      </label>
      <input
        id="debounce-query"
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          void search(event.target.value);
        }}
      />
      <p>
        {text("Requests: ", "요청 횟수: ")}
        <output aria-label={text("Request count", "요청 횟수")}>
          {requests}
        </output>
      </p>
      <ul aria-label={text("Results", "검색 결과")}>
        {results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>
    </section>
  );
}
