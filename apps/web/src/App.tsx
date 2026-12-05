import { getMissionBundle, type Locale } from "@react-rehab/missions";
import { useEffect, useMemo, useState } from "react";
import { getMissions } from "./missions/registry";

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    localStorage.getItem("rehab.locale") === "en" ? "en" : "ko"
  );
  const bundle = getMissionBundle(locale);
  const copy = bundle.app;
  const missions = useMemo(() => getMissions(locale), [locale]);
  const [selectedId, setSelectedId] = useState(
    () => location.pathname.split("/")[2] ?? ""
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const stored: unknown = JSON.parse(
        localStorage.getItem("rehab.completed") ?? "[]"
      );
      return Array.isArray(stored)
        ? stored.filter(
            (id): id is string =>
              typeof id === "string" &&
              missions.some((mission) => mission.id === id)
          )
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onPopState = () =>
      setSelectedId(location.pathname.split("/")[2] ?? "");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    localStorage.setItem("rehab.locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    localStorage.setItem("rehab.completed", JSON.stringify(completedIds));
  }, [completedIds]);

  const selectedMission = useMemo(
    () => missions.find((mission) => mission.id === selectedId) ?? missions[0],
    [missions, selectedId]
  );

  useEffect(() => {
    if (
      selectedMission &&
      location.pathname !== `/missions/${selectedMission.id}`
    ) {
      history.replaceState(null, "", `/missions/${selectedMission.id}`);
    }
  }, [selectedMission]);

  if (!selectedMission) {
    return <main className="empty-app">{copy.noMissions}</main>;
  }

  const Exercise = selectedMission.Exercise;
  const completed = completedIds.includes(selectedMission.id);

  function toggleCompleted() {
    setCompletedIds((ids) =>
      ids.includes(selectedMission.id)
        ? ids.filter((id) => id !== selectedMission.id)
        : [...ids, selectedMission.id]
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-heading">
          <p className="eyebrow">{copy.appEyebrow}</p>
          <h1>{copy.appTitle}</h1>
          <p>{copy.appSummary}</p>
        </div>

        <fieldset className="language-switcher">
          <legend>{copy.languageLabel}</legend>
          <button
            aria-pressed={locale === "en"}
            onClick={() => setLocale("en")}
            type="button"
          >
            {copy.english}
          </button>
          <button
            aria-pressed={locale === "ko"}
            onClick={() => setLocale("ko")}
            type="button"
          >
            {copy.korean}
          </button>
        </fieldset>

        <nav aria-label={copy.navLabel} className="mission-nav">
          {missions.map((mission, index) => {
            const active = mission.id === selectedMission.id;
            const isCompleted = completedIds.includes(mission.id);

            return (
              <a
                aria-current={active ? "page" : undefined}
                className={active ? "mission-button active" : "mission-button"}
                key={mission.id}
                href={`/missions/${mission.id}`}
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0
                  )
                    return;
                  event.preventDefault();
                  if (!active) {
                    history.pushState(null, "", `/missions/${mission.id}`);
                    setSelectedId(mission.id);
                  }
                }}
              >
                <span className="mission-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mission-button-copy">
                  <span>{mission.title}</span>
                  <span>{isCompleted ? copy.completed : mission.summary}</span>
                </span>
              </a>
            );
          })}
        </nav>

        <p className="progress">
          {completedIds.length} / {missions.length}
          {copy.progressCompleted}
        </p>
      </aside>

      <main className="mission-panel">
        <section className="mission-header" aria-labelledby="mission-title">
          <div>
            <p className="eyebrow">{copy.currentMission}</p>
            <h2 id="mission-title">{selectedMission.title}</h2>
            <p>{selectedMission.summary}</p>
          </div>
          <button
            className="review-button"
            aria-pressed={completed}
            onClick={toggleCompleted}
            type="button"
          >
            {completed ? copy.undoCompleted : copy.markCompleted}
          </button>
        </section>

        <section className="preview-panel" aria-labelledby="reference-title">
          <div className="preview-heading">
            <h3 id="reference-title">{copy.referenceTitle}</h3>
            <p>{copy.referenceDescription}</p>
          </div>
          <img
            className="reference-image"
            src={`/mission-previews/${locale}/${selectedMission.id}.svg`}
            alt={`${selectedMission.title} — ${copy.referenceTitle}`}
          />
        </section>

        <section className="info-grid" aria-label={copy.missionDetails}>
          <InfoCard
            title={copy.requirements}
            items={selectedMission.requirements}
          />
          <InfoCard
            title={copy.manualVerification}
            items={selectedMission.verification}
          />
        </section>

        <details className="info-card label-reference">
          <summary>{copy.uiLabels}</summary>
          <p>{copy.uiLabelsDescription}</p>
          <ul>
            {selectedMission.uiLabels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </details>

        <section className="command-grid" aria-label={copy.missionWorkspace}>
          <InfoCard title={copy.testCommand}>
            <code>{selectedMission.testCommand}</code>
          </InfoCard>
          <InfoCard title={copy.targetFile}>
            <code>{selectedMission.targetFile}</code>
          </InfoCard>
        </section>

        <section className="preview-panel" aria-labelledby="preview-title">
          <div className="preview-heading">
            <p className="eyebrow">{copy.livePreview}</p>
            <h3 id="preview-title">{copy.exerciseSurface}</h3>
          </div>
          <Exercise />
        </section>
      </main>
    </div>
  );
}

function InfoCard({
  children,
  items,
  title
}: {
  children?: React.ReactNode;
  items?: string[];
  title: string;
}) {
  return (
    <article className="info-card">
      <h3>{title}</h3>
      {items ? (
        <ol>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : (
        children
      )}
    </article>
  );
}
