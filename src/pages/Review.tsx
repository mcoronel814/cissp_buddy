import { useParams } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { ScoreSummary } from "../components/ScoreSummary";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { formatDuration, formatStamp } from "../lib/format";

const MOCK_NOTE =
  "A common unofficial practice target is about 70% raw. ISC2 does not publish a raw cut score, and the real exam is scaled. This number is practice feedback only.";

const PRACTICE_NOTE = "Practice records the first answer you select. Later attempts update the same domain stats.";

export default function Review() {
  const { id = "" } = useParams();
  const { progress } = useProgress();
  const session = progress.sessions.find((item) => item.id === id);
  useTitle(session ? session.label : "Review");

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
      <ButtonLink to={session.kind === "mock" ? "/mock" : "/quiz"}>
        {session.kind === "mock" ? "Back to mock" : "Back to quiz"}
      </ButtonLink>
    </div>
  );
}
