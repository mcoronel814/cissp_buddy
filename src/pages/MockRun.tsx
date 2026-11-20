import { useEffect, useRef, useState } from "react";
import { useBlocker } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { getQuestion } from "../content/load";
import { Button } from "../components/Button";
import { ChoiceList } from "../components/ChoiceList";
import { Panel } from "../components/Panel";
import { QuestionMap } from "../components/QuestionMap";
import { Timer } from "../components/Timer";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";

export default function MockRun() {
  useTitle("Mock exam");
  const { progress, chooseMock, flag, move, submitMock } = useProgress();
  const active = progress.active?.kind === "mock" ? progress.active : null;
  const activeRef = useRef(active);
  activeRef.current = active;
  const [ask, setAsk] = useState(false);

  const blocker = useBlocker(({ nextLocation }) => {
    const current = activeRef.current;
    if (!current) return false;
    if (nextLocation.pathname.startsWith("/review/")) return false;
    return true;
  });

  useEffect(() => {
    if (!active) return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [active]);

  useEffect(() => {
    if (active) window.scrollTo(0, 0);
  }, [active?.index]);

  if (!active) {
    return (
      <Panel title="mock">
        <p className="text-sm text-muted">No mock is running. If the clock ran out, the review opens from Progress.</p>
        <ButtonLink to="/mock" className="mt-4" kind="primary">
          Back to mock
        </ButtonLink>
      </Panel>
    );
  }

  const index = active.index;
  const question = getQuestion(active.questionIds[index] ?? "");
  const blanks = active.answers.filter((choice) => choice == null).length;

  function requestSubmit() {
    if (blanks > 0) setAsk(true);
    else submitMock();
  }

  return (
    <div className="space-y-4">
      {blocker.state === "blocked" ? (
        <Panel title="leave mock">
          <p className="text-sm">The timer keeps running if you leave. You can resume from Mock until time is up.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button kind="primary" onClick={() => blocker.reset?.()}>
              Stay
            </Button>
            <Button onClick={() => blocker.proceed?.()}>Leave</Button>
          </div>
        </Panel>
      ) : null}
      {ask ? (
        <Panel title="submit">
          <p className="text-sm">{blanks} unanswered. Blanks count as misses. Submit anyway?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button kind="primary" onClick={() => submitMock()}>
              Submit
            </Button>
            <Button onClick={() => setAsk(false)}>Keep working</Button>
          </div>
        </Panel>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
        <Panel
          title={active.label}
          right={
            <span>
              {index + 1}/{active.questionIds.length}
            </span>
          }
        >
          {active.endsAt ? (
            <div className="mb-4 lg:hidden">
              <Timer endsAt={active.endsAt} />
            </div>
          ) : null}
          {question ? (
            <>
              <p className="text-[15px] leading-7">{question.stem}</p>
              <div className="mt-4">
                <ChoiceList
                  choices={question.choices}
                  selected={active.answers[index] ?? null}
                  correctIndex={question.correctIndex}
                  revealed={false}
                  locked={false}
                  onSelect={(choice) => chooseMock(index, choice)}
                />
              </div>
            </>
          ) : (
            <p className="text-sm">This item is no longer in the bank.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => flag(index)}>{active.flagged[index] ? "unflag" : "flag"}</Button>
            <Button onClick={() => move(index - 1)} disabled={index === 0}>
              Previous
            </Button>
            <Button onClick={() => move(index + 1)} disabled={index === active.questionIds.length - 1}>
              Next
            </Button>
            <Button kind="primary" onClick={requestSubmit}>
              Submit
            </Button>
          </div>
          <p className="mt-3 text-[11px] text-muted">You can change an answer until you submit. No explanation until then.</p>
        </Panel>
        <div className="space-y-4">
          {active.endsAt ? (
            <Panel title="timer">
              <Timer endsAt={active.endsAt} />
            </Panel>
          ) : null}
          <Panel title="map">
            <QuestionMap answers={active.answers} flagged={active.flagged} current={index} onJump={move} />
          </Panel>
        </div>
      </div>
    </div>
  );
}
