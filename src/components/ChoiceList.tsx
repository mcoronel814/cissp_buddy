import { cn } from "../lib/cn";

export function ChoiceList({
  choices,
  selected,
  correctIndex,
  revealed,
  locked,
  onSelect,
}: {
  choices: readonly string[];
  selected: number | null;
  correctIndex: number;
  revealed: boolean;
  locked: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="space-y-2" role="group" aria-label="Answers">
      {choices.map((choice, index) => {
        const letter = String.fromCharCode(65 + index);
        const isSelected = selected === index;
        const isCorrect = index === correctIndex;
        let tone = "border-line bg-panel hover:border-cyan";
        if (revealed && isCorrect) tone = "border-green bg-[var(--ok-bg)]";
        else if (revealed && isSelected && !isCorrect) tone = "border-wrong bg-[var(--bad-bg)]";
        else if (!revealed && isSelected) tone = "border-cyan bg-raised";
        else if (revealed) tone = "border-line bg-panel";
        return (
          <button
            key={letter}
            type="button"
            disabled={locked}
            onClick={() => onSelect(index)}
            className={cn("flex w-full gap-3 rounded-sm border px-3 py-3 text-left text-sm leading-relaxed", tone)}
          >
            <span className={cn("shrink-0", revealed && isCorrect ? "text-green" : "text-cyan")}>{letter}</span>
            <span>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}
