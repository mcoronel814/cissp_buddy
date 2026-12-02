import { useState } from "react";
import { Link } from "react-router-dom";
import { questions } from "../content/load";
import { Button, ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { localDate } from "../lib/dates";
import { formatDuration, formatPercent, formatStamp } from "../lib/format";
import { parseProgress } from "../lib/storage";
import { domainStats, flaggedQuestions, missedQuestions, readiness } from "../lib/stats";

export default function ProgressPage() {
  useTitle("Progress");
  const { progress, storageOk, replaceProgress, reset } = useProgress();
  const stats = domainStats(progress, questions).slice().sort((a, b) => a.score - b.score || a.domain.id - b.domain.id);
  const missed = missedQuestions(progress, questions);
  const flagged = flaggedQuestions(progress, questions);
  const score = readiness(stats);
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function exportProgress() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `8-domains-${localDate()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function onImport(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = parseProgress(JSON.parse(await file.text()));
      if (!parsed) {
        setMessage("That file is not a progress export from this app.");
        return;
      }
      replaceProgress(parsed);
      setMessage("Imported. Theme and history in the file replaced what was stored here.");
    } catch {
      setMessage("Could not read that file.");
    }
  }

  return (
    <div className="space-y-4">
      {!storageOk ? (
        <Panel title="storage">
          <p className="text-sm">
            Saved progress could not be read or written. You can export what is on screen, or reset to start clean.
            Reset replaces the unreadable save.
          </p>
        </Panel>
      ) : null}

      <Panel title="weak areas" right={<span>{formatPercent(score)} readiness</span>}>
        <ul className="space-y-3">
          {stats.map((stat) => (
            <li key={stat.domain.id} className="text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span>
                  d{stat.domain.id} {stat.domain.shortName}
                </span>
                <span className="text-xs">
                  <Link className="text-cyan hover:underline" to={`/domains/${stat.domain.slug}`}>
                    guide
                  </Link>
                  <span className="text-muted"> · </span>
                  <Link className="text-cyan hover:underline" to={`/quiz?domain=${stat.domain.slug}`}>
                    quiz
                  </Link>
                  <span className="text-muted"> · </span>
                  <Link className="text-cyan hover:underline" to={`/flashcards?domain=${stat.domain.slug}`}>
                    cards
                  </Link>
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                {stat.attempted}/{stat.bank} · {stat.accuracy == null ? "not started" : formatPercent(stat.accuracy * 100)} · score{" "}
                {formatPercent(stat.score * 100)}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Sorted with the weakest score first. Unstarted domains sit at zero.</p>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="missed" right={<span>{missed.length}</span>}>
          {missed.length === 0 ? (
            <p className="text-sm text-muted">No missed questions yet.</p>
          ) : (
            <ul className="max-h-64 space-y-2 overflow-auto text-sm">
              {missed.slice(0, 30).map((question) => (
                <li key={question.id} className="text-muted">
                  <span className="text-cyan">d{question.domainId}</span> {question.stem}
                </li>
              ))}
            </ul>
          )}
          <ButtonLink to="/quiz" className="mt-3" kind="primary">
            Study missed
          </ButtonLink>
        </Panel>
        <Panel title="flagged" right={<span>{flagged.length}</span>}>
          {flagged.length === 0 ? (
            <p className="text-sm text-muted">No flags yet. Use flag during a quiz or a mock.</p>
          ) : (
            <ul className="max-h-64 space-y-2 overflow-auto text-sm">
              {flagged.slice(0, 30).map((question) => (
                <li key={question.id}>
                  <span className="text-amber">d{question.domainId}</span> {question.stem}
                </li>
              ))}
            </ul>
          )}
          <ButtonLink to="/quiz" className="mt-3">
            Study flagged
          </ButtonLink>
        </Panel>
      </div>

      <Panel title="recent sessions">
        {progress.sessions.length === 0 ? (
          <p className="text-sm text-muted">Finished quizzes and mocks show up here.</p>
        ) : (
          <ul className="divide-y divide-line border border-line">
            {progress.sessions.map((session) => (
              <li key={session.id}>
                <Link to={`/review/${session.id}`} className="flex items-baseline justify-between gap-3 px-3 py-2 text-sm hover:bg-raised">
                  <span>{session.label}</span>
                  <span className="text-xs text-muted">
                    {formatDuration(session.durationSec)} · {formatStamp(session.finishedAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title="backup">
        <p className="max-w-[68ch] text-sm text-muted">
          Progress lives in localStorage under eight-domains.v1. Export a copy before you clear the browser. Import
          replaces what is stored on this device.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button kind="primary" onClick={exportProgress}>
            Export JSON
          </Button>
          <label className="text-sm text-cyan">
            Import
            <input
              className="mt-1 block text-xs text-muted"
              type="file"
              accept="application/json,.json"
              onChange={(event) => {
                const file = event.target.files?.[0];
                void onImport(file);
                event.target.value = "";
              }}
            />
          </label>
        </div>
        {message ? <p className="mt-3 text-sm text-amber">{message}</p> : null}
      </Panel>

      <Panel title="reset">
        <p className="text-sm text-muted">Clears scores, flags, cards, streak, and sessions. Keeps the theme.</p>
        <label className="mt-3 block text-xs text-muted" htmlFor="reset">
          Type RESET to enable
        </label>
        <input
          id="reset"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          className="mt-1 w-40 border border-line bg-raised px-2 py-2 text-sm"
          autoComplete="off"
        />
        <Button
          className="mt-3"
          kind="danger"
          disabled={confirm !== "RESET"}
          onClick={() => {
            reset();
            setConfirm("");
            setMessage("Progress cleared.");
          }}
        >
          Reset progress
        </Button>
      </Panel>
    </div>
  );
}
