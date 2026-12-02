import { Link } from "react-router-dom";
import { questions } from "../content/load";
import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { ProgressBar } from "../components/ProgressBar";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { localDate } from "../lib/dates";
import { formatPercent } from "../lib/format";
import { domainStats, nextDomain, readiness } from "../lib/stats";
import { effectiveStreak } from "../lib/streak";

export default function Dashboard() {
  useTitle("Dashboard");
  const { progress } = useProgress();
  const stats = domainStats(progress, questions);
  const score = readiness(stats);
  const next = nextDomain(stats);
  const streak = effectiveStreak(progress.streak, localDate());
  const started = stats.filter((stat) => stat.attempted > 0).length;
  const reason =
    next.attempted >= 5
      ? "Lowest score among domains with at least 5 answered questions."
      : "Least covered domain, with exam weight as the tie break.";
  const latest = progress.sessions[0];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="readiness" right={<span>{started}/8 started</span>}>
          <p className="text-3xl text-green">{formatPercent(score)}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Weighted by exam share. Domains you have not started count as zero. From questions answered in this app.
            Not an exam prediction.
          </p>
        </Panel>
        <Panel title="streak" right={<span>local date</span>}>
          <p className="text-3xl text-green">{streak.current}</p>
          <p className="mt-2 text-xs text-muted">
            day streak · longest {streak.longest}
            {streak.lastStudyDate ? ` · last ${streak.lastStudyDate}` : ""}
          </p>
        </Panel>
        <Panel title="next" right={<span className="text-amber">{next.domain.weight}%</span>}>
          <p className="text-sm text-cyan">d{next.domain.id}</p>
          <h2 className="mt-1 text-base">{next.domain.shortName}</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted">{reason}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <ButtonLink to={`/domains/${next.domain.slug}`} kind="primary">
              Open guide
            </ButtonLink>
            <ButtonLink to={`/quiz?domain=${next.domain.slug}`}>Quiz</ButtonLink>
            <ButtonLink to={`/flashcards?domain=${next.domain.slug}`}>Cards</ButtonLink>
          </div>
        </Panel>
      </div>

      {latest ? (
        <p className="text-xs text-muted">
          Last session: {latest.label} ·{" "}
          <Link className="text-cyan hover:underline" to={`/review/${latest.id}`}>
            review
          </Link>
        </p>
      ) : null}

      <Panel title="domains">
        <ul className="space-y-4">
          {stats.map((stat) => (
            <li key={stat.domain.id}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                <span>
                  <span className="text-cyan">d{stat.domain.id}</span> {stat.domain.name}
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
              <p className="mb-1 text-xs text-muted">
                {stat.attempted}/{stat.bank} · {stat.accuracy == null ? "not started" : `${formatPercent(stat.accuracy * 100)} acc`}
              </p>
              <ProgressBar value={stat.accuracy} />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
