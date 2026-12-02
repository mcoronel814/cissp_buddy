import { Link, useParams } from "react-router-dom";
import { DOMAINS, domainBySlug } from "../content/domains";
import { getGuide } from "../content/load";
import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

export default function Guide() {
  const { slug = "" } = useParams();
  const domain = domainBySlug(slug);
  const guide = domain ? getGuide(domain.id) : undefined;
  useTitle(domain ? domain.shortName : "Domain");

  if (!domain || !guide) {
    return (
      <Panel title="missing">
        <p className="text-sm">That domain is not in this app.</p>
        <ButtonLink to="/domains" className="mt-4" kind="primary">
          All domains
        </ButtonLink>
      </Panel>
    );
  }

  const index = DOMAINS.findIndex((item) => item.id === domain.id);
  const previous = index > 0 ? DOMAINS[index - 1] : null;
  const following = index >= 0 && index < DOMAINS.length - 1 ? DOMAINS[index + 1] : null;

  return (
    <div className="space-y-4">
      <Panel title={domain.slug} right={<span className="text-amber">{domain.weight}%</span>}>
        <p className="text-xs text-cyan">d{domain.id}</p>
        <h1 className="mt-1 text-2xl">{domain.name}</h1>
        {guide.overview.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-3 max-w-[68ch] text-sm leading-7">
            {paragraph}
          </p>
        ))}
        <div className="mt-4 flex flex-wrap gap-2">
          <ButtonLink to={`/quiz?domain=${domain.slug}`} kind="primary">
            Quiz this domain
          </ButtonLink>
          <ButtonLink to={`/flashcards?domain=${domain.slug}`}>Cards</ButtonLink>
        </div>
      </Panel>

      <nav className="flex flex-wrap gap-2" aria-label="Sections">
        {guide.sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="border border-line bg-panel px-2 py-1 text-xs text-muted hover:border-cyan hover:text-cyan"
          >
            {section.title}
          </a>
        ))}
      </nav>

      {guide.sections.map((section) => (
        <article key={section.id} id={section.id} className="section-anchor">
          <Panel title={section.title}>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mb-3 max-w-[68ch] text-[15px] leading-7">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="mb-3 max-w-[68ch] space-y-1 text-sm">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="text-cyan">-</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.terminal ? (
              <div className="term">
                <div className="mb-2 text-xs text-muted">// {section.terminal.title}</div>
                <pre className="whitespace-pre-wrap">{section.terminal.lines.join("\n")}</pre>
              </div>
            ) : null}
            <p className="mt-4 max-w-[68ch] border-l-2 border-amber pl-3 text-sm text-muted">
              <span className="text-amber">exam · </span>
              {section.examAngle}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ButtonLink to={`/quiz?domain=${domain.slug}&section=${section.id}`} kind="primary">
                Quiz this section
              </ButtonLink>
              <ButtonLink to={`/flashcards?domain=${domain.slug}&section=${section.id}`}>
                Cards for this section
              </ButtonLink>
            </div>
          </Panel>
        </article>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {previous ? (
          <ButtonLink to={`/domains/${previous.slug}`}>Previous · d{previous.id} {previous.shortName}</ButtonLink>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap gap-2">
          <ButtonLink to={`/quiz?domain=${domain.slug}`} kind="primary">
            Quiz this domain
          </ButtonLink>
          <ButtonLink to={`/flashcards?domain=${domain.slug}`}>Cards</ButtonLink>
        </div>
        {following ? (
          <ButtonLink to={`/domains/${following.slug}`}>Next · d{following.id} {following.shortName}</ButtonLink>
        ) : (
          <span />
        )}
      </div>
      <p className="text-xs text-muted">
        <Link to="/domains" className="text-cyan hover:underline">
          All domains
        </Link>
      </p>
    </div>
  );
}
