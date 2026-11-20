import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DOMAINS, domainBySlug } from "../content/domains";
import { questions } from "../content/load";
import { Button, ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { flaggedQuestions, missedQuestions } from "../lib/stats";
import { createActive, drawPractice, type PracticeMode } from "../lib/session";
import type { DomainId } from "../types";

export default function QuizSetup() {
  useTitle("Quiz");
  const { progress, startSession, abandon } = useProgress();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preset = domainBySlug(params.get("domain") ?? "");
  const [domainId, setDomainId] = useState<DomainId>(preset?.id ?? 1);
  const [pending, setPending] = useState<PracticeMode | null>(null);
  const missed = missedQuestions(progress, questions).length;
  const flagged = flaggedQuestions(progress, questions).length;
  const active = progress.active;

  const launch = useMemo(() => {
    return (mode: PracticeMode) => {
      const ids = drawPractice(mode, questions, progress, Math.random, domainId);
      if (ids.length === 0) return;
      const domain = DOMAINS.find((item) => item.id === domainId);
      const label =
        mode === "domain"
          ? `Domain ${domainId} · ${domain?.shortName ?? ""}`
          : mode === "mixed"
            ? "Mixed · 20"
            : mode === "missed"
              ? "Missed"
              : "Flagged";
      startSession(
        createActive({
          kind: "practice",
          label,
          questionIds: ids,
          endsAt: null,
          flagged: ids.map((id) => progress.questions[id]?.flagged ?? false),
        }),
      );
      navigate("/quiz/run");
    };
  }, [domainId, navigate, progress, startSession]);

  function request(mode: PracticeMode) {
    if (mode !== "domain" && mode !== "mixed") {
      const count = mode === "missed" ? missed : flagged;
      if (count === 0) return;
    }
    if (active) {
      setPending(mode);
      return;
    }
    launch(mode);
  }

  return (
    <div className="space-y-4">
      {active ? (
        <Panel title="session in progress" right={<span className="text-amber">{active.kind}</span>}>
          <p className="text-sm">
            {active.label} is still open
            {active.kind === "mock" ? ". The timer keeps running." : "."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <ButtonLink to={active.kind === "mock" ? "/mock/run" : "/quiz/run"} kind="primary">
              Resume
            </ButtonLink>
            <Button
              kind="danger"
              onClick={() => {
                abandon();
                setPending(null);
              }}
            >
              Abandon
            </Button>
          </div>
        </Panel>
      ) : null}

      {pending ? (
        <Panel title="replace session">
          <p className="text-sm">
            Starting a new quiz abandons {active?.label}.{" "}
            {active?.kind === "mock" ? "An unfinished mock is not scored." : "Answered practice items stay in your stats."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              kind="primary"
              onClick={() => {
                abandon();
                const mode = pending;
                setPending(null);
                launch(mode);
              }}
            >
              Replace it
            </Button>
            <Button onClick={() => setPending(null)}>Keep the current one</Button>
          </div>
        </Panel>
      ) : null}

      <Panel title="practice">
        <p className="max-w-[68ch] text-sm text-muted">
          One question at a time. The first choice is the one that counts. The explanation opens immediately. Keys: 1–4
          answer, f flags, n continues.
        </p>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="one domain">
          <label className="block text-xs text-muted" htmlFor="domain">
            domain
          </label>
          <select
            id="domain"
            value={domainId}
            onChange={(event) => setDomainId(Number(event.target.value) as DomainId)}
            className="mt-2 w-full border border-line bg-raised px-2 py-2 text-sm"
          >
            {DOMAINS.map((domain) => (
              <option key={domain.id} value={domain.id}>
                d{domain.id} {domain.name}
              </option>
            ))}
          </select>
          <Button className="mt-3" kind="primary" onClick={() => request("domain")}>
            Start domain quiz
          </Button>
        </Panel>
        <Panel title="mixed">
          <p className="text-sm leading-relaxed">
            20 questions, weighted toward the domains that count for more of the exam. Immediate feedback, same as a
            domain quiz.
          </p>
          <Button className="mt-3" kind="primary" onClick={() => request("mixed")}>
            Start mixed quiz
          </Button>
        </Panel>
        <Panel title="missed" right={<span>{missed}</span>}>
          <p className="text-sm text-muted">Questions whose last result was incorrect.</p>
          <Button className="mt-3" kind="primary" disabled={missed === 0} onClick={() => request("missed")}>
            Review missed
          </Button>
        </Panel>
        <Panel title="flagged" right={<span>{flagged}</span>}>
          <p className="text-sm text-muted">Anything you marked to look at again.</p>
          <Button className="mt-3" kind="primary" disabled={flagged === 0} onClick={() => request("flagged")}>
            Review flagged
          </Button>
        </Panel>
      </div>
    </div>
  );
}
