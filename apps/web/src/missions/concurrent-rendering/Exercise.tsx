import { useState } from 'react';
import { useExerciseText } from '../exerciseLocale';

const categories = ['Design', 'Engineering'] as const;
const items = categories.flatMap((category) =>
  Array.from({ length: 600 }, (_, index) => ({
    category,
    name: `${category} Item ${index + 1}`
  }))
);

function SlowRow({ name }: { name: string }) {
  // Simulate a costly row render so scheduling is observable in the browser.
  const start = performance.now();
  while (performance.now() - start < 0.15) {
    // Intentional exercise workload.
  }
  return <li>{name}</li>;
}

function Results({ query, category }: { query: string; category: string }) {
  const text = useExerciseText();
  const matches = items.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <ul
      aria-label={text('Results', '검색 결과')}
      style={{ maxHeight: 240, overflowY: 'auto' }}
    >
      {matches.map((item) => (
        <SlowRow key={item.name} name={item.name} />
      ))}
    </ul>
  );
}

export default function Exercise() {
  const text = useExerciseText();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  return (
    <section aria-labelledby='concurrent-title'>
      <h2 id='concurrent-title'>{text('Large Catalog', '큰 목록 검색')}</h2>
      <label htmlFor='catalog-query'>
        {text('Search catalog', '목록 검색')}
      </label>
      <input
        id='catalog-query'
        type='search'
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div>
        {['All', ...categories].map((value) => (
          <button
            key={value}
            type='button'
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
          >
            {value === 'All'
              ? text('All', '전체')
              : value === 'Design'
                ? text('Design', '디자인')
                : text('Engineering', '엔지니어링')}
          </button>
        ))}
      </div>
      <p role='status' aria-label={text('Render status', '렌더링 상태')}>
        {text('Ready', '준비 완료')}
      </p>
      <Results query={query} category={category} />
    </section>
  );
}
