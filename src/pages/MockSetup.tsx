import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FULL_DRAW, FULL_SECONDS, QUICK_DRAW, QUICK_SECONDS } from "../content/counts";
import { questions } from "../content/load";
import { Button, ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { Timer } from "../components/Timer";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { formatDuration } from "../lib/format";
import { createActive, drawMock, plannedSize } from "../lib/session";

export default function MockSetup() {
  useTitle("Mock exam");
  const { progress, startSession, abandon } = useProgress();
  const navigate = useNavigate();
  const [pending, setPending] = useState<"full" | "quick" | null>(null);
  const full = plannedSize(questions, FULL_DRAW);
  const quick = plannedSize(questions, QUICK_DRAW);
  const active = progress.active?.kind === "mock" ? progress.active : null;
  const other = progress.active && progress.active.kind !== "mock" ? progress.active : null;

  function launch(preset: "full" | "quick") {
    const draw = drawMock(questions, preset);
    if (draw.ids.length === 0) return;
    const seconds = preset === "full" ? FULL_SECONDS : QUICK_SECONDS;
    startSession(
      createActive({
        kind: "mock",
        label: preset === "full" ? "Mock · full" : "Mock · quick",
        questionIds: draw.ids,
        endsAt: new Date(Date.now() + seconds * 1000).toISOString(),
        flagged: draw.ids.map((id) => progress.questions[id]?.flagged ?? false),
      }),
    );
    navigate("/mock/run");
  }

  function request(preset: "full" | "quick") {
    if (progress.active) {
      setPending(preset);
      return;
    }
    launch(preset);
  }

  return (
    <div className="space-y-4">
      {active?.endsAt ? (
        <Panel title="mock running" right={<Timer endsAt={active.endsAt} />}>
          <p className="text-sm">{active.label} is still on the clock. Leaving this page does not pause it.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <ButtonLink to="/mock/run" kind="primary">
              Resume
            </ButtonLink>
            <Button kind="danger" onClick={() => abandon()}>
              Abandon unscored
            </Button>
          </div>
        </Panel>
      ) : null}
      {other ? (
        <Panel title="practice in progress">
          <p className="text-sm">{other.label} is open. Starting a mock replaces it. Answered practice items stay in your stats.</p>
        </Panel>
      ) : null}
      {pending ? (
        <Panel title="replace session">
          <p className="text-sm">This abandons the open session. An unfinished mock is not scored.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              kind="primary"
              onClick={() => {
                const preset = pending;
                setPending(null);
                launch(preset);
              }}
            >
              Start anyway
            </Button>
            <Button onClick={() => setPending(null)}>Cancel</Button>
          </div>
        </Panel>
      ) : null}

      <Panel title="rules">
        <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
          No explanations until you submit or the clock hits zero. You can change an answer and flag items. Unanswered
          questions count as misses on the mock score. The real CISSP is scaled. This is a raw practice score only.
        </p>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="full" right={<span>{formatDuration(FULL_SECONDS)}</span>}>
          <p className="text-3xl text-green">{full.total}</p>
          <p className="mt-2 text-sm text-muted">
            questions, drawn by exam weight.
            {full.short ? " The bank is short in at least one domain, so this set is under 125." : " 125 when the bank is full."}
          </p>
          <Button className="mt-4" kind="primary" onClick={() => request("full")}>
            Start full mock
          </Button>
        </Panel>
        <Panel title="quick" right={<span>{formatDuration(QUICK_SECONDS)}</span>}>
          <p className="text-3xl text-green">{quick.total}</p>
          <p className="mt-2 text-sm text-muted">Same weighting, shorter sitting. About 58 minutes.</p>
          <Button className="mt-4" kind="primary" onClick={() => request("quick")}>
            Start quick mock
          </Button>
        </Panel>
      </div>
    </div>
  );
}
