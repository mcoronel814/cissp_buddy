import { describe, expect, it } from "vitest";
import { DOMAINS } from "../content/domains";
import { MIN_CARDS, MIN_QUESTIONS } from "../content/counts";
import { flashcards, getGuide, questions } from "../content/load";

describe("question bank", () => {
  it("meets the minimum count for every domain", () => {
    for (const domain of DOMAINS) {
      const items = questions.filter((question) => question.domainId === domain.id);
      expect(items.length, domain.name).toBeGreaterThanOrEqual(MIN_QUESTIONS[domain.id]);
      const cards = flashcards.filter((card) => card.domainId === domain.id);
      expect(cards.length, `${domain.name} cards`).toBeGreaterThanOrEqual(MIN_CARDS);
    }
  });

  it("gives every item a real explanation and four distinct choices", () => {
    const ids = new Set<string>();
    for (const question of questions) {
      expect(ids.has(question.id), question.id).toBe(false);
      ids.add(question.id);
      expect(new Set(question.choices).size, question.id).toBe(4);
      expect(question.explanation.length, question.id).toBeGreaterThan(40);
      expect(question.stem.length, question.id).toBeGreaterThan(40);
      question.choiceRationales.forEach((rationale, index) => {
        expect(rationale.length, `${question.id} rationale ${index}`).toBeGreaterThan(30);
        expect(rationale.toLowerCase()).not.toBe("incorrect");
        expect(rationale.toLowerCase()).not.toBe("incorrect.");
      });
      const lowered = question.choices.map((choice) => choice.toLowerCase());
      expect(lowered.some((choice) => choice.includes("all of the above"))).toBe(false);
      expect(lowered.some((choice) => choice.includes("none of the above"))).toBe(false);
    }
  });

  it("ships a guide with terminal blocks for every domain", () => {
    for (const domain of DOMAINS) {
      const guide = getGuide(domain.id);
      expect(guide, domain.name).toBeTruthy();
      expect(guide!.sections.length).toBeGreaterThanOrEqual(5);
      expect(guide!.overview.length).toBeGreaterThan(80);
      const terminals = guide!.sections.filter((section) => (section.terminal?.lines.length ?? 0) >= 4);
      expect(terminals.length, domain.name).toBeGreaterThanOrEqual(4);
      for (const section of guide!.sections) {
        expect(section.paragraphs.length).toBeGreaterThanOrEqual(2);
        expect(section.examAngle.length).toBeGreaterThan(20);
      }
    }
  });
});
