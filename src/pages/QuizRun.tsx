import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getQuestion } from "../content/load";
import { Button } from "../components/Button";
import { ChoiceList } from "../components/ChoiceList";
import { Panel } from "../components/Panel";
import { QuestionMap } from "../components/QuestionMap";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";

export default function QuizRun() {
  useTitle("Quiz");
  const navigate = useNavigate();
  const { progress, answerPractice, flag, move, finishPracticeSession } = useProgress();
  const active = progress.active?.kind === "practice" ? progress.active : null;
  const pending = useRef<string | null>(null);

  useEffect(() => {
    if (!active && !pending.current) navigate("/quiz", { replace: true });
  }, [active, navigate]);

  useEffect(() => {
    const id = pending.current;
    if (!id) return;
    if (progress.sessions.some((session) => session.id === id)) {
      pending.current = null;
      navigate(`/review/${id}`, { replace: true });
    }
  }, [progress.sessions, navigate]);

  useEffect(() => {
    if (active) window.scrollTo(0, 0);
  }, [active?.index]);

  useEffect(() => {
    if (!active) return;
    const index = active.index;
    const revealed = active.revealed[index] ?? false;
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key >= "1" && event.key <= "4") {
        if (!revealed) {
          event.preventDefault();
          answerPractice(index, Number(event.key) - 1);
        }
      } else if (event.key === "f") {
        event.preventDefault();
        flag(index);
      } else if (event.key === "n" && revealed) {
        event.preventDefault();
        goNext();
      }
    }
    function goNext() {
      if (!active) return;
      if (index >= active.questionIds.length - 1) {
        pending.current = active.id;
        finishPracticeSession();
        return;
      }
      move(index + 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, answerPractice, finishPracticeSession, flag, move]);

  if (!active) return <p className="text-sm text-muted">loading session…</p>;

  const index = active.index;
  const id = active.questionIds[index];
  const question = id ? getQuestion(id) : undefined;
  const revealed = active.revealed[index] ?? false;

  function go(next: number) {
    if (next >= active!.questionIds.length) {
      pending.current = active!.id;
      finishPracticeSession();
      return;
    }
    move(next);
  }

  if (!question) {
    return (
      <Panel title="missing item">
        <p className="text-sm">This item is no longer in the bank.</p>
        <Button className="mt-3" onClick={() => go(index + 1)}>
          Continue
        </Button>
      </Panel>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div className="space-y-4">
        <Panel
          title={active.label}
          right={
            <span>
              {index + 1}/{active.questionIds.length}
            </span>
          }
        >
          <p className="text-xs text-muted">First choice counts. f flags. n continues after the explanation.</p>
          <p className="mt-4 text-[15px] leading-7">{question.stem}</p>
          <div className="mt-4">
            <ChoiceList
              choices={question.choices}
              selected={active.answers[index] ?? null}
              correctIndex={question.correctIndex}
              revealed={revealed}
              locked={revealed}
              onSelect={(choice) => answerPractice(index, choice)}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => flag(index)}>{active.flagged[index] ? "unflag" : "flag"}</Button>
            {index > 0 ? <Button onClick={() => move(index - 1)}>Previous</Button> : null}
            {revealed ? (
              <Button kind="primary" onClick={() => go(index + 1)}>
                {index === active.questionIds.length - 1 ? "Finish" : "Next"}
              </Button>
            ) : null}
            <Button onClick={() => go(active.questionIds.length)}>End session</Button>
          </div>
        </Panel>
        {revealed ? (
          <Panel title="explanation">
            <div aria-live="polite">
              <p className="max-w-[68ch] text-sm leading-7">{question.explanation}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {question.choiceRationales.map((rationale, choice) => (
                  <li key={choice}>
                    <span className={choice === question.correctIndex ? "text-green" : "text-muted"}>
                      {choice === question.correctIndex ? "+" : "-"} {String.fromCharCode(65 + choice)}.
                    </span>{" "}
                    {rationale}
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        ) : null}
      </div>
      <Panel title="map">
        <QuestionMap
          answers={active.answers}
          flagged={active.flagged}
          current={index}
          revealed={active.revealed}
          onJump={move}
        />
      </Panel>
    </div>
  );
}
