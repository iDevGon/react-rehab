import { useState } from 'react';
import { useExerciseText } from '../exerciseLocale';

const chapters = Array.from(
  { length: 30 },
  (_, index) => `Chapter ${index + 1}`
);

export default function Exercise() {
  const text = useExerciseText();
  const [progress, setProgress] = useState(0);
  const [updates, setUpdates] = useState(0);

  return (
    <section aria-labelledby='scroll-title'>
      <h2 id='scroll-title'>{text('Reading Progress', '읽기 진행률')}</h2>
      <p>
        {text('Progress: ', '진행률: ')}
        <output aria-label={text('Scroll progress', '스크롤 진행률')}>
          {progress}%
        </output>
      </p>
      <progress
        aria-label={text('Reading progress', '읽기 진행률')}
        max={100}
        value={progress}
      />
      <p>
        {text('Updates: ', '갱신 횟수: ')}
        <output aria-label={text('Update count', '갱신 횟수')}>
          {updates}
        </output>
      </p>
      <section
        aria-label={text('Scrollable article', '스크롤 문서')}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users must be able to scroll the article.
        tabIndex={0}
        style={{
          height: 240,
          overflowY: 'auto',
          border: '1px solid currentColor',
          padding: 16
        }}
        onScroll={(event) => {
          const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
          setProgress(
            Math.round(
              (scrollTop / Math.max(1, scrollHeight - clientHeight)) * 100
            )
          );
          setUpdates((count) => count + 1);
        }}
      >
        {chapters.map((chapter) => (
          <p key={chapter}>
            {text(chapter, chapter.replace('Chapter', '챕터'))}:{' '}
            {text(
              'Scroll through the article to measure how often progress updates.',
              '문서를 스크롤하며 진행률이 얼마나 자주 갱신되는지 확인하세요.'
            )}
          </p>
        ))}
      </section>
    </section>
  );
}
