import { useState } from 'react';
import { useExerciseText } from '../exerciseLocale';

const projects = [
  'Deck Builder',
  'Route Planner',
  'Invoice Studio',
  'Recipe Index',
  'Launch Checklist'
];

let calculationRuns = 0;

export function resetPerformanceCounters() {
  calculationRuns = 0;
}

function expensiveFilter(query: string) {
  calculationRuns += 1;

  for (let index = 0; index < 150000; index += 1) {
    Math.sqrt(index);
  }

  return projects.filter((project) =>
    project.toLowerCase().includes(query.toLowerCase())
  );
}

export default function Exercise() {
  const text = useExerciseText();
  const [dense, setDense] = useState(false);
  const [query, setQuery] = useState('');
  const visibleProjects = expensiveFilter(query);

  return (
    <section aria-labelledby='performance-title'>
      <h2 id='performance-title'>{text('Project Search', '프로젝트 필터')}</h2>

      <label htmlFor='project-filter'>
        {text('Filter projects', '프로젝트 검색')}
      </label>
      <input
        id='project-filter'
        onChange={(event) => setQuery(event.target.value)}
        type='search'
        value={query}
      />

      <button onClick={() => setDense((current) => !current)} type='button'>
        {text('Toggle density', '밀도 전환')}
      </button>

      <p>
        {text('Density: ', '밀도: ')}
        {dense ? text('Compact', '좁게') : text('Comfortable', '여유롭게')}
      </p>
      <p role='status' aria-label={text('Calculation runs', '계산 횟수')}>
        {calculationRuns}
      </p>

      <ul aria-label={text('Projects', '프로젝트 목록')}>
        {visibleProjects.map((project) => (
          <li key={project}>{project}</li>
        ))}
      </ul>
    </section>
  );
}
