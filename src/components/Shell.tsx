import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { cn } from "../lib/cn";
import { consumeGradedMock } from "../lib/session";

const primary = [
  { to: "/dashboard", label: "Dashboard", hint: "dash" },
  { to: "/domains", label: "Domains", hint: "study" },
  { to: "/quiz", label: "Quiz", hint: "quiz" },
  { to: "/flashcards", label: "Flashcards", hint: "cards" },
];

const secondary = [
  { to: "/mock", label: "Mock exam", hint: "mock" },
  { to: "/progress", label: "Progress", hint: "review" },
  { to: "/about", label: "About", hint: "about" },
  { to: "/disclaimer", label: "Disclaimer", hint: "legal" },
];

function promptFor(pathname: string): string {
  if (pathname === "/") return "~";
  if (pathname.startsWith("/domains/")) return `~/domains/${pathname.split("/")[2] ?? ""}`;
  if (pathname.startsWith("/review/")) return "~/review";
  return `~${pathname}`;
}

function Item({ to, label, hint, onClick }: { to: string; label: string; hint: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "flex items-baseline justify-between gap-3 border-l-2 px-3 py-2 text-sm",
          isActive ? "border-green bg-raised text-text" : "border-transparent text-muted hover:bg-raised hover:text-text",
        )
      }
    >
      <span>{label}</span>
      <span className="text-[11px] text-cyan">{hint}</span>
    </NavLink>
  );
}

export function Shell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { progress, setTheme } = useProgress();
  const [more, setMore] = useState(false);
  const prevMock = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    setMore(false);
  }, [location.pathname]);

  useEffect(() => {
    const graded = consumeGradedMock();
    const current = progress.active?.kind === "mock" ? progress.active.id : null;
    if (prevMock.current === undefined) prevMock.current = current;
    const previous = prevMock.current ?? null;
    prevMock.current = current;
    const target = graded ?? (previous && !current ? previous : null);
    if (!target || current) return;
    const latest = progress.sessions.find((session) => session.id === target);
    if (latest?.kind === "mock" && location.pathname !== `/review/${latest.id}`) {
      navigate(`/review/${latest.id}`);
    }
  }, [progress.active, progress.sessions, location.pathname, navigate]);

  const prompt = promptFor(location.pathname);

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-panel focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-panel md:flex">
        <Brand />
        <nav className="mt-4 flex flex-col" aria-label="Primary">
          {primary.map((item) => (
            <Item key={item.to} {...item} />
          ))}
          <div className="mx-3 my-3 border-t border-line" />
          {secondary.map((item) => (
            <Item key={item.to} {...item} />
          ))}
        </nav>
        <div className="mt-auto border-t border-line p-3">
          <button
            type="button"
            onClick={() => setTheme(progress.theme === "dark" ? "light" : "dark")}
            className="mb-3 text-xs text-cyan"
          >
            theme: {progress.theme === "dark" ? "dark" : "light"}
          </button>
          <p className="text-[11px] leading-relaxed text-muted">
            Independent study tool. Not affiliated with ISC2.{" "}
            <NavLink to="/disclaimer" className="text-cyan">
              Disclaimer
            </NavLink>
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b border-line bg-panel md:hidden">
          <div className="flex items-center justify-between px-3 py-2">
            <Brand compact />
            <button
              type="button"
              onClick={() => setTheme(progress.theme === "dark" ? "light" : "dark")}
              className="text-xs text-cyan"
            >
              {progress.theme}
            </button>
          </div>
          <p className="px-3 pb-2 text-[11px] text-muted">Independent study tool. Not affiliated with ISC2.</p>
        </header>
        <main id="content" className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 md:px-8 md:pb-10">
          <p className="mb-4 text-xs text-muted">
            <span className="text-cyan">user@8d</span>
            <span>:</span>
            <span className="text-green">{prompt}</span>
            <span>$</span>
          </p>
          <Outlet />
        </main>
        {more ? (
          <div className="fixed inset-x-0 bottom-14 z-40 border-t border-line bg-panel md:hidden">
            {secondary.map((item) => (
              <Item key={item.to} {...item} onClick={() => setMore(false)} />
            ))}
          </div>
        ) : null}
        <nav
          className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-5 border-t border-line bg-panel md:hidden"
          aria-label="Mobile"
        >
          {primary.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn("flex items-center justify-center text-xs", isActive ? "text-green" : "text-muted")
              }
            >
              {item.hint}
            </NavLink>
          ))}
          <button
            type="button"
            className={cn("text-xs", more ? "text-green" : "text-muted")}
            aria-expanded={more}
            onClick={() => setMore((value) => !value)}
          >
            more
          </button>
        </nav>
      </div>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className={cn("block", compact ? "" : "border-b border-line px-4 py-4")}>
      <span className="block text-[11px] text-cyan">8d</span>
      <span className="block text-sm">8 Domains</span>
    </Link>
  );
}
