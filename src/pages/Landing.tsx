import { Link } from "react-router-dom";
import { DOMAINS } from "../content/domains";
import { questions } from "../content/load";
import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

const steps = [
  { cmd: "read", text: "Open a domain guide. The notes are original and written for people who already work in IT." },
  { cmd: "drill", text: "Answer practice questions. The first choice counts, then you get the reason the others miss." },
  { cmd: "sit", text: "Run a timed mock. Full length is 125 questions and 3 hours. A 40-question set is there when you want a shorter pass." },
];

export default function Landing() {
  useTitle("8 Domains");
  return (
    <div className="space-y-4">
      <Panel title="~/8domains" right={<span className="text-green">free</span>}>
        <p className="text-xs text-cyan">$ ./study --local --no-account</p>
        <h1 className="mt-3 text-4xl md:text-5xl">8 DOMAINS</h1>
        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-muted">
          A free community study tool for the CISSP exam. Eight domains, practice questions, flashcards, and timed
          mocks. Progress stays in this browser. Nothing is uploaded.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to="/dashboard" kind="primary">
            Open dashboard
          </ButtonLink>
          <ButtonLink to="/quiz">Start a quiz</ButtonLink>
          <ButtonLink to="/disclaimer">Disclaimer</ButtonLink>
        </div>
        <p className="mt-6 max-w-[68ch] border-l-2 border-amber pl-3 text-sm text-muted">
          <span className="text-amber">note · </span>
          Independent study tool. Not affiliated with ISC2. Not official exam content. Confirm the current outline
          before you rely on the weights below.
        </p>
      </Panel>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <Panel key={step.cmd} title={step.cmd}>
            <p className="text-sm leading-relaxed">{step.text}</p>
          </Panel>
        ))}
      </div>

      <Panel title="exam weights" right={<span>{questions.length} items in the bank</span>}>
        <p className="mb-4 max-w-[68ch] text-sm text-muted">
          Weights follow the public April 2024 CISSP outline, which was still current when this app was written. They
          are also how the full mock samples questions.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr>
                <th className="py-2 pr-3 font-normal">#</th>
                <th className="py-2 pr-3 font-normal">domain</th>
                <th className="py-2 pr-3 font-normal">weight</th>
                <th className="py-2 font-normal">what you are deciding</th>
              </tr>
            </thead>
            <tbody>
              {DOMAINS.map((domain) => (
                <tr key={domain.id} className="border-t border-line">
                  <td className="py-2 pr-3 text-cyan">d{domain.id}</td>
                  <td className="py-2 pr-3">
                    <Link className="hover:text-cyan" to={`/domains/${domain.slug}`}>
                      {domain.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-amber">{domain.weight}%</td>
                  <td className="py-2 text-muted">{domain.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
