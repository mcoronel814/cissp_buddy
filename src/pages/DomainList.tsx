import { Link } from "react-router-dom";
import { DOMAINS } from "../content/domains";
import { questionsForDomain } from "../content/load";
import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

export default function DomainList() {
  useTitle("Domains");
  return (
    <div className="space-y-4">
      <Panel title="study">
        <p className="max-w-[68ch] text-sm text-muted">
          Eight guides. Each one is original teaching notes, not a copy of a course book. Read the section, then quiz
          the domain while the ideas are still warm.
        </p>
      </Panel>
      <div className="grid gap-4 md:grid-cols-2">
        {DOMAINS.map((domain) => (
          <Panel
            key={domain.id}
            title={`d${domain.id} ${domain.shortName}`}
            right={<span className="text-amber">{domain.weight}%</span>}
          >
            <h2 className="text-base">{domain.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{domain.summary}</p>
            <p className="mt-3 text-xs text-muted">{questionsForDomain(domain.id).length} practice questions</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ButtonLink to={`/domains/${domain.slug}`} kind="primary">
                Guide
              </ButtonLink>
              <ButtonLink to={`/quiz?domain=${domain.slug}`}>Quiz</ButtonLink>
              <Link to={`/flashcards?domain=${domain.slug}`} className="self-center text-xs text-cyan hover:underline">
                Cards
              </Link>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
