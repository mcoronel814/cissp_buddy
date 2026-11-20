import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

export default function Disclaimer() {
  useTitle("Disclaimer");
  return (
    <div className="space-y-4">
      <Panel title="disclaimer">
        <h1 className="text-2xl">Read this first</h1>
        <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-7">
          <p>
            This tool is an independent study aid. It is not affiliated with, endorsed by, or sponsored by ISC2.
          </p>
          <p>
            CISSP is a certification offered by ISC2. Those names belong to their owner. Nothing here is an official
            exam item, an official course, or a copy of the exam outline's task text.
          </p>
          <p>
            Domain weights follow the public April 2024 outline, which was still the published outline when this app
            was written. Outlines change. Confirm the current one on the ISC2 site before you rely on the weights.
          </p>
          <p>
            Questions, flashcards, and guides were written for practice. They can be wrong, incomplete, or out of date.
            They are not legal, professional, or exam advice. Check facts against current official materials and your
            own references.
          </p>
          <p>
            A score in this app is a raw percentage of these practice items. The real exam uses scaled scoring. ISC2
            does not publish a raw passing score. Nothing here predicts whether you will pass.
          </p>
          <p>
            No account is required. Progress is stored in this browser only. You can export a copy from the Progress
            page.
          </p>
        </div>
      </Panel>
    </div>
  );
}
