import {
  type AppCopy,
  getMissionBundle,
  type Locale
} from "@react-rehab/missions";
import { useEffect, useMemo, useState } from "react";
import { ExerciseLocale } from "./missions/exerciseLocale";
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
  const missionNumber = String(missions.indexOf(selectedMission) + 1).padStart(
    2,
    "0"
  );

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

        <div className="sidebar-progress">
          <p className="progress">
            {completedIds.length} / {missions.length}
            {copy.progressCompleted}
          </p>
          <progress
            aria-label={copy.progressCompleted.trim()}
            value={completedIds.length}
            max={missions.length}
          />
        </div>

        <nav aria-label={copy.navLabel} className="mission-nav">
          <p className="nav-heading">{copy.navLabel}</p>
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
                  {isCompleted && (
                    <span className="completion-status">{copy.completed}</span>
                  )}
                </span>
              </a>
            );
          })}
        </nav>
      </aside>

      <main className="mission-panel">
        <section className="mission-header" aria-labelledby="mission-title">
          <div>
            <p className="eyebrow">
              {copy.currentMission} <span aria-hidden="true">/</span>{" "}
              {missionNumber}
            </p>
            <h2 id="mission-title">{selectedMission.title}</h2>
            <p>{selectedMission.summary}</p>
          </div>
          <button
            className="review-button"
            aria-pressed={completed}
            onClick={toggleCompleted}
            type="button"
          >
            <span aria-hidden="true" className="completion-icon">
              {completed ? "✓" : "+"}
            </span>
            {completed ? copy.undoCompleted : copy.markCompleted}
          </button>
        </section>

        <div className="mission-workspace">
          <div className="mission-instructions">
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

            <section
              className="command-grid"
              aria-label={copy.missionWorkspace}
            >
              <InfoCard title={copy.targetFile}>
                <code>{selectedMission.targetFile}</code>
              </InfoCard>
              <InfoCard title={copy.testCommand}>
                <TestCommand
                  key={selectedMission.testCommand}
                  command={selectedMission.testCommand}
                  copy={copy}
                />
              </InfoCard>
            </section>
          </div>

          <div className="mission-previews">
            <section
              className="preview-panel reference-panel"
              aria-labelledby="reference-title"
            >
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

            <section
              className="preview-panel live-panel"
              aria-labelledby="preview-title"
            >
              <div className="preview-heading">
                <p className="eyebrow">
                  <span className="live-dot" aria-hidden="true" />
                  {copy.livePreview}
                </p>
                <h3 id="preview-title">{copy.exerciseSurface}</h3>
              </div>
              <div className="exercise-surface">
                <ExerciseLocale.Provider value={locale}>
                  <Exercise />
                </ExerciseLocale.Provider>
              </div>
            </section>
          </div>
        </div>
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

function TestCommand({ command, copy }: { command: string; copy: AppCopy }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <div className="copy-command">
        <code>{command}</code>
        <button className="copy-button" type="button" onClick={copyCommand}>
          <span aria-hidden="true">{status === "copied" ? "✓" : "⧉"}</span>
          {status === "copied" ? copy.commandCopied : copy.copyCommand}
        </button>
      </div>
      <div
        className={
          status === "error" ? "copy-status" : "copy-status visually-hidden"
        }
        role="status"
      >
        {status === "error"
          ? copy.copyFailed
          : status === "copied"
            ? copy.commandCopied
            : ""}
      </div>
    </>
  );
}
