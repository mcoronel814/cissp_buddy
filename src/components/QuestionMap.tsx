import { cn } from "../lib/cn";

export function QuestionMap({
  answers,
  flagged,
  current,
  revealed,
  onJump,
}: {
  answers: (number | null)[];
  flagged: boolean[];
  current: number;
  revealed?: boolean[];
  onJump: (index: number) => void;
}) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-1 sm:grid-cols-10 lg:grid-cols-5">
        {answers.map((answer, index) => {
          const done = revealed ? revealed[index] : answer != null;
          const flag = flagged[index];
          const here = index === current;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onJump(index)}
              aria-current={here ? "true" : undefined}
              aria-label={`Question ${index + 1}${flag ? ", flagged" : ""}${done ? ", answered" : ""}`}
              className={cn(
                "h-8 border text-xs",
                here && "border-cyan text-cyan",
                !here && flag && "border-amber text-amber",
                !here && !flag && done && "border-green text-green",
                !here && !flag && !done && "border-line text-muted",
              )}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-muted">cyan current · green answered · amber flagged</p>
    </div>
  );
}
