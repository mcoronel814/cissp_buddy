import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DOMAINS, domainById, domainBySlug } from "../content/domains";
import { cardsForDomain, flashcards, getGuide } from "../content/load";
import { Button, ButtonLink } from "../components/Button";
import { FlashCardView } from "../components/FlashCardView";
import { Panel } from "../components/Panel";
import { useProgress } from "../context/ProgressContext";
import { useTitle } from "../hooks/useTitle";
import { isDue, orderCards } from "../lib/cards";
import { localDate } from "../lib/dates";
import type { DomainId, Flashcard } from "../types";

type Filter = "domain" | "all" | "due";

export default function Flashcards() {
  useTitle("Flashcards");
  const { progress, rateCard } = useProgress();
  const [params] = useSearchParams();
  const preset = domainBySlug(params.get("domain") ?? "");
  const [domainId, setDomainId] = useState<DomainId>(preset?.id ?? 1);
  const [filter, setFilter] = useState<Filter>(preset ? "domain" : "all");
  const [sectionScope, setSectionScope] = useState<string | null>(null);
  const [queue, setQueue] = useState<Flashcard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knew, setKnew] = useState(0);
  const [again, setAgain] = useState(0);
  const today = localDate();

  const dueCount = useMemo(
    () => flashcards.filter((card) => isDue(progress.cards[card.id], today)).length,
    [progress.cards, today],
  );

  useEffect(() => {
    if (preset) setDomainId(preset.id);
  }, [preset]);

  const sectionParam = params.get("section");
  const section =
    preset && preset.id === domainId
      ? (getGuide(preset.id)?.sections.find((item) => item.id === sectionParam) ?? null)
      : null;
  const sectionCards = section
    ? cardsForDomain(domainId).filter((card) => card.sectionId === section.id)
    : [];

  function start(nextFilter: Filter, sectionId?: string) {
    const pool = nextFilter === "domain" ? cardsForDomain(domainId) : flashcards;
    const scoped = sectionId ? pool.filter((card) => card.sectionId === sectionId) : pool;
    const ordered = orderCards(scoped, progress.cards, today, Math.random);
    const selected = nextFilter === "due" ? ordered.filter((card) => isDue(progress.cards[card.id], today)) : ordered;
    setFilter(nextFilter);
    setSectionScope(sectionId ?? null);
    setQueue(selected);
    setIndex(0);
    setFlipped(false);
    setKnew(0);
    setAgain(0);
  }

  const card = queue?.[index];

  useEffect(() => {
    if (!card) return;
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT") return;
      if (target.tagName === "BUTTON") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === " ") {
        event.preventDefault();
        setFlipped((value) => !value);
      } else if (event.key === "k") {
        event.preventDefault();
        mark("knew");
      } else if (event.key === "j") {
        event.preventDefault();
        mark("review");
      }
    }
    function mark(rating: "knew" | "review") {
      if (!card) return;
      rateCard(card.id, rating);
      if (rating === "knew") setKnew((value) => value + 1);
      else setAgain((value) => value + 1);
      setFlipped(false);
      setIndex((value) => value + 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, rateCard]);

  function mark(rating: "knew" | "review") {
    if (!card) return;
    rateCard(card.id, rating);
    if (rating === "knew") setKnew((count) => count + 1);
    else setAgain((count) => count + 1);
    setFlipped(false);
    setIndex((value) => value + 1);
  }

  if (!queue) {
    return (
      <div className="space-y-4">
        <Panel title="decks">
          <p className="max-w-[68ch] text-sm text-muted">
            Flip the card, then mark it. Knew it moves the card out 1, 3, or 7 days. Need review brings it back today.
            Space flips. j needs review. k knew it.
          </p>
        </Panel>
        <div className="grid gap-4 md:grid-cols-3">
          {section ? (
            <Panel title="this section" right={<span>{sectionCards.length}</span>}>
              <p className="text-sm">{section.title}</p>
              <Button
                className="mt-3"
                kind="primary"
                disabled={sectionCards.length === 0}
                onClick={() => start("domain", section.id)}
              >
                Study this section
              </Button>
            </Panel>
          ) : null}
          <Panel title="domain">
            <select
              aria-label="Domain deck"
              value={domainId}
              onChange={(event) => setDomainId(Number(event.target.value) as DomainId)}
              className="w-full border border-line bg-raised px-2 py-2 text-sm"
            >
              {DOMAINS.map((domain) => (
                <option key={domain.id} value={domain.id}>
                  d{domain.id} {domain.shortName}
                </option>
              ))}
            </select>
            <Button className="mt-3" kind={section ? "ghost" : "primary"} onClick={() => start("domain")}>
              Study domain
            </Button>
          </Panel>
          <Panel title="all" right={<span>{flashcards.length}</span>}>
            <p className="text-sm text-muted">Due cards first, then new cards, then cards you already know.</p>
            <Button className="mt-3" kind="primary" onClick={() => start("all")}>
              Study all
            </Button>
          </Panel>
          <Panel title="due" right={<span>{dueCount}</span>}>
            <p className="text-sm text-muted">Cards marked for review, or whose wait is over.</p>
            <Button className="mt-3" kind="primary" disabled={dueCount === 0} onClick={() => start("due")}>
              Study due
            </Button>
          </Panel>
        </div>
      </div>
    );
  }

  if (!card) {
    const studied = filter === "domain" ? domainById(domainId) : null;
    return (
      <Panel title="deck complete" right={<span>{sectionScope ? "section" : filter}</span>}>
        {queue.length === 0 ? (
          <p className="text-sm">
            {sectionScope
              ? "This section has no cards."
              : "Nothing is due. Study a domain deck, or wait until a card comes back."}
          </p>
        ) : (
          <p className="text-sm">
            Knew it {knew}. Need review {again}. Ratings are saved in this browser.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button kind="primary" onClick={() => setQueue(null)}>
            Back to decks
          </Button>
          {studied ? (
            <>
              <ButtonLink to={`/domains/${studied.slug}`}>Domain guide</ButtonLink>
              <ButtonLink to={`/quiz?domain=${studied.slug}`}>Quiz this domain</ButtonLink>
            </>
          ) : null}
        </div>
      </Panel>
    );
  }

  return (
    <div className="space-y-4">
      <Panel
        title={sectionScope ? "section cards" : filter === "domain" ? `d${card.domainId} cards` : `${filter} cards`}
        right={
          <span>
            {index + 1}/{queue.length}
          </span>
        }
      >
        <FlashCardView card={card} stat={progress.cards[card.id]} flipped={flipped} onFlip={() => setFlipped((value) => !value)} />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => mark("review")}>Need review</Button>
          <Button kind="primary" onClick={() => mark("knew")}>
            Knew it
          </Button>
          <Button onClick={() => setQueue(null)}>Stop</Button>
        </div>
        <p className="mt-3 text-[11px] text-muted">space flip · j review · k knew · this pass {knew} knew / {again} review</p>
      </Panel>
    </div>
  );
}
