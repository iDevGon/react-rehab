import { useState } from "react";

export default function Exercise() {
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
      <h2 id="debounce-title">Project Finder</h2>
      <label htmlFor="debounce-query">Search projects</label>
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
        Requests: <output aria-label="Request count">{requests}</output>
      </p>
      <ul aria-label="Results">
        {results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>
    </section>
  );
}
