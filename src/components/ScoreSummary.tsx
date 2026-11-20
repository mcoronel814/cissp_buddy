import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { domainById } from "../content/domains";
import { getQuestion } from "../content/load";
import { formatPercent } from "../lib/format";
import { scoreAttempt } from "../lib/session";
import { cn } from "../lib/cn";
import { Panel } from "./Panel";

type Filter = "all" | "missed" | "flagged";

export function ScoreSummary({
  label,
  questionIds,
  answers,
  flagged,
  note,
}: {
  label: string;
  questionIds: string[];
  answers: (number | null)[];
  flagged: boolean[];
  note: string;
}) {
  const score = useMemo(() => scoreAttempt(questionIds, answers, getQuestion), [questionIds, answers]);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(0);
  const percent = score.total === 0 ? 0 : (score.correct / score.total) * 100;
  const rows = questionIds.map((id, index) => {
    const question = getQuestion(id);
    const choice = answers[index] ?? null;
    const missed = !question || choice == null || choice !== question.correctIndex;
    return { id, index, question, choice, missed, flagged: flagged[index] ?? false };
  });
  const visible = rows.filter((row) => {
    if (filter === "missed") return row.missed;
    if (filter === "flagged") return row.flagged;
    return true;
  });

  return (
    <div className="space-y-4">
      <Panel title={label} right={<span className="text-green">{formatPercent(percent)}</span>}>
        <p className="text-3xl text-green">
          {score.correct}
          <span className="text-lg text-muted">/{score.total}</span>
        </p>
        <p className="mt-2 max-w-[68ch] text-sm text-muted">{note}</p>
        <p className="mt-3 text-xs text-muted">
          answered {score.answered} · blank {Math.max(0, score.total - score.answered)}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr>
                <th className="py-1 pr-3 font-normal">domain</th>
                <th className="py-1 pr-3 font-normal">correct</th>
                <th className="py-1 font-normal">raw</th>
              </tr>
            </thead>
            <tbody>
              {score.byDomain.map((row) => {
                const domain = domainById(row.domainId);
                return (
                  <tr key={row.domainId} className="border-t border-line">
                    <td className="py-2 pr-3">
                      d{row.domainId} {domain?.shortName}
                    </td>
                    <td className="py-2 pr-3 tabular-nums">
                      {row.correct}/{row.total}
                    </td>
                    <td className="py-2 tabular-nums text-cyan">
                      {formatPercent(row.total === 0 ? 0 : (row.correct / row.total) * 100)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel
        title="review"
        right={
          <span className="flex gap-2">
            {(["all", "missed", "flagged"] as Filter[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn("text-xs", filter === item ? "text-cyan" : "text-muted")}
              >
                {item}
              </button>
            ))}
          </span>
        }
      >
        {visible.length === 0 ? (
          <p className="text-sm text-muted">Nothing in this filter.</p>
        ) : (
          <ul className="divide-y divide-line border border-line">
            {visible.map((row) => {
              const expanded = open === row.index;
              const marker = !row.question ? "?" : row.choice == null ? "." : row.missed ? "-" : "+";
              const markerClass = marker === "+" ? "text-green" : marker === "-" ? "text-wrong" : "text-muted";
              return (
                <li key={`${row.id}-${row.index}`}>
                  <button
                    type="button"
                    className="flex w-full items-baseline gap-3 px-3 py-2 text-left text-sm hover:bg-raised"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : row.index)}
                  >
                    <span className={cn("w-3 shrink-0", markerClass)}>{marker}</span>
                    <span className="w-8 shrink-0 text-xs text-muted">{String(row.index + 1).padStart(2, "0")}</span>
                    <span className="w-8 shrink-0 text-xs text-cyan">d{row.question?.domainId ?? "?"}</span>
                    <span className="min-w-0 truncate">{row.question?.stem ?? "This item is no longer in the bank."}</span>
                  </button>
                  {expanded ? (
                    <div className="border-t border-line bg-raised px-3 py-3 text-sm leading-relaxed">
                      {row.question ? (
                        <>
                          <p>{row.question.stem}</p>
                          <p className="mt-3 text-xs text-muted">
                            your answer: {row.choice == null ? "blank" : String.fromCharCode(65 + row.choice)}
                            {" · "}
                            correct: {String.fromCharCode(65 + row.question.correctIndex)}
                            {row.flagged ? " · flagged" : ""}
                          </p>
                          <p className="mt-3">{row.question.explanation}</p>
                          <ul className="mt-3 space-y-2">
                            {row.question.choiceRationales.map((rationale, index) => (
                              <li key={index} className="text-sm">
                                <span className={index === row.question?.correctIndex ? "text-green" : "text-muted"}>
                                  {index === row.question?.correctIndex ? "+" : "-"} {String.fromCharCode(65 + index)}.
                                </span>{" "}
                                {rationale}
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <p>This item is no longer in the bank.</p>
                      )}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted">
          <Link to="/quiz" className="text-cyan hover:underline">
            Drill missed or flagged questions
          </Link>
        </p>
      </Panel>
    </div>
  );
}
