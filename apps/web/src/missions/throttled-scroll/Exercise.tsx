import { useState } from "react";

const chapters = Array.from(
  { length: 30 },
  (_, index) => `Chapter ${index + 1}`
);

export default function Exercise() {
  const [progress, setProgress] = useState(0);
  const [updates, setUpdates] = useState(0);

  return (
    <section aria-labelledby="scroll-title">
      <h2 id="scroll-title">Reading Progress</h2>
      <p>
        Progress: <output aria-label="Scroll progress">{progress}%</output>
      </p>
      <progress aria-label="Reading progress" max={100} value={progress} />
      <p>
        Updates: <output aria-label="Update count">{updates}</output>
      </p>
      <section
        aria-label="Scrollable article"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users must be able to scroll the article.
        tabIndex={0}
        style={{
          height: 240,
          overflowY: "auto",
          border: "1px solid currentColor",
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
            {chapter}: Scroll through the article to measure how often progress
            updates.
          </p>
        ))}
      </section>
    </section>
  );
}
