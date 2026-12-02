import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { ScoreSummary } from "../components/ScoreSummary";
import { domainById } from "../content/domains";
import { getQuestion } from "../content/load";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { formatDuration, formatStamp } from "../lib/format";
import { createActive } from "../lib/session";

const MOCK_NOTE =
  "A common unofficial practice target is about 70% raw. ISC2 does not publish a raw cut score, and the real exam is scaled. This number is practice feedback only.";

const PRACTICE_NOTE = "Practice records the first answer you select. Later attempts update the same domain stats.";

export default function Review() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { progress, startSession } = useProgress();
  const session = progress.sessions.find((item) => item.id === id);
  const [replace, setReplace] = useState(false);
  useTitle(session ? session.label : "Review");

  const domain = session?.domainId ? domainById(session.domainId) : null;
  const missedIds = session
    ? session.questionIds.filter((questionId, index) => {
        const question = getQuestion(questionId);
        if (!question) return false;
        return session.answers[index] !== question.correctIndex;
      })
    : [];

  function begin() {
    if (!session || !domain || missedIds.length === 0) return;
    startSession(
      createActive({
        kind: "practice",
        label: `Missed · ${session.label}`,
        questionIds: missedIds,
        endsAt: null,
        domainId: domain.id,
        flagged: missedIds.map((questionId) => progress.questions[questionId]?.flagged ?? false),
      }),
    );
    navigate("/quiz/run");
  }

  if (!session) {
    return (
      <Panel title="missing">
        <p className="text-sm">No attempt with that id is stored in this browser.</p>
        <ButtonLink to="/progress" className="mt-4" kind="primary">
          Progress
        </ButtonLink>
      </Panel>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted">
        {session.label} · {formatDuration(session.durationSec)} · {formatStamp(session.finishedAt)}
      </p>
      <ScoreSummary
        label={session.label}
        questionIds={session.questionIds}
        answers={session.answers}
        flagged={session.flagged}
        note={session.kind === "mock" ? MOCK_NOTE : PRACTICE_NOTE}
      />
      {replace && progress.active ? (
        <Panel title="replace session">
          <p className="text-sm">
            Retrying abandons {progress.active.label}.{" "}
            {progress.active.kind === "mock"
              ? "An unfinished mock is not scored."
              : "Answered practice items stay in your stats."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              kind="primary"
              onClick={() => {
                setReplace(false);
                begin();
              }}
            >
              Replace it
            </Button>
            <Button onClick={() => setReplace(false)}>Keep the current one</Button>
          </div>
        </Panel>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {domain ? (
          <ButtonLink to={`/domains/${domain.slug}`} kind="primary">
            Back to this domain
          </ButtonLink>
        ) : (
          <ButtonLink to={session.kind === "mock" ? "/mock" : "/quiz"} kind="primary">
            {session.kind === "mock" ? "Back to mock" : "Back to quiz"}
          </ButtonLink>
        )}
        {domain && missedIds.length > 0 ? (
          <Button
            onClick={() => {
              if (progress.active) {
                setReplace(true);
                return;
              }
              begin();
            }}
          >
            Retry missed from this attempt
          </Button>
        ) : null}
      </div>
    </div>
  );
}
