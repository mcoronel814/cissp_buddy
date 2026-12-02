import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

export default function About() {
  useTitle("About");
  return (
    <div className="space-y-4">
      <Panel title="about">
        <h1 className="text-2xl">8 Domains</h1>
        <p className="mt-3 max-w-[68ch] text-sm leading-7">
          A free, community-style study tool for people preparing for the CISSP exam. It is built for practitioners who
          want something that reads like a utility. There is no account, no paywall, and no server.
        </p>
        <p className="mt-3 max-w-[68ch] text-sm leading-7">
          CISSP and ISC2 are trademarks of their owner. This project is not affiliated with, endorsed by, or sponsored
          by ISC2.
        </p>
      </Panel>
      <Panel title="what stays on this machine">
        <p className="max-w-[68ch] text-sm leading-7">
          Quiz results, flags, flashcard boxes, mock attempts, the streak, and the theme live in localStorage under the
          key <span className="text-cyan">eight-domains.v1</span>. Clearing site data, using a private window, or
          switching devices does not carry that history. Export a copy from Progress.
        </p>
        <p className="mt-3 max-w-[68ch] text-sm leading-7">
          A production build on Node 20 or newer registers a service worker so the app can open again without a
          network. The dev server leaves that cache off, so local edits are not stuck behind an old copy. On older
          Node, the same build still produces the static app, without the worker.
        </p>
      </Panel>
      <Panel title="add a question">
        <p className="max-w-[68ch] text-sm leading-7">
          Drop an object into <span className="text-cyan">src/content/questions/domain-N.json</span>. Keep the id
          unique. Use four choices and four rationales. correctIndex is 0 through 3. sectionId names a section in that
          domain's guide. Flashcards use the same pattern in{" "}
          <span className="text-cyan">src/content/flashcards/</span>. Guides are TypeScript modules in{" "}
          <span className="text-cyan">src/content/guides/</span>.
        </p>
        <pre className="term mt-4 whitespace-pre-wrap text-xs">{`{
  "id": "d1-000",
  "domainId": 1,
  "sectionId": "governance-documents",
  "stem": "Workplace scenario.",
  "choices": ["A", "B", "C", "D"],
  "correctIndex": 0,
  "explanation": "Why the best choice is best.",
  "choiceRationales": ["Why A.", "Why B.", "Why C.", "Why D."]
}`}</pre>
      </Panel>
    </div>
  );
}
