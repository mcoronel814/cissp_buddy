import type { Flashcard } from "../types";
import type { CardStat } from "../types";

export function FlashCardView({
  card,
  stat,
  flipped,
  onFlip,
}: {
  card: Flashcard;
  stat: CardStat | undefined;
  flipped: boolean;
  onFlip: () => void;
}) {
  const label = !stat ? "new" : `box ${stat.box}${stat.due ? ` · due ${stat.due}` : ""}`;
  return (
    <div className="card-scene h-72 sm:h-80">
      <div className={cnClass(flipped)}>
        <button
          type="button"
          className="card-face flex flex-col rounded-sm border border-line bg-panel p-4 text-left"
          onClick={onFlip}
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
        >
          <span className="text-[11px] text-cyan">front · {label}</span>
          <span className="mt-4 text-base leading-relaxed">{card.front}</span>
          <span className="mt-auto text-[11px] text-muted">flip</span>
        </button>
        <button
          type="button"
          className="card-face card-back flex flex-col rounded-sm border border-cyan bg-panel p-4 text-left"
          onClick={onFlip}
          aria-hidden={!flipped}
          tabIndex={flipped ? 0 : -1}
        >
          <span className="text-[11px] text-green">back · {label}</span>
          <span className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{card.back}</span>
          <span className="mt-auto text-[11px] text-muted">flip back</span>
        </button>
      </div>
    </div>
  );
}

function cnClass(flipped: boolean) {
  return flipped ? "card-inner flipped" : "card-inner";
}
