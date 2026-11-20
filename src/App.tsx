import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Shell } from "./components/Shell";
import { ProgressProvider } from "./context/ProgressContext";

const Landing = lazy(() => import("./pages/Landing"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const DomainList = lazy(() => import("./pages/DomainList"));
const Guide = lazy(() => import("./pages/Guide"));
const QuizSetup = lazy(() => import("./pages/QuizSetup"));
const QuizRun = lazy(() => import("./pages/QuizRun"));
const Flashcards = lazy(() => import("./pages/Flashcards"));
const MockSetup = lazy(() => import("./pages/MockSetup"));
const MockRun = lazy(() => import("./pages/MockRun"));
const Review = lazy(() => import("./pages/Review"));
const ProgressPage = lazy(() => import("./pages/Progress"));
const About = lazy(() => import("./pages/About"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Page({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p className="text-sm text-muted">loading…</p>}>{children}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Shell />,
    children: [
      { index: true, element: <Page><Landing /></Page> },
      { path: "dashboard", element: <Page><Dashboard /></Page> },
      { path: "domains", element: <Page><DomainList /></Page> },
      { path: "domains/:slug", element: <Page><Guide /></Page> },
      { path: "quiz", element: <Page><QuizSetup /></Page> },
      { path: "quiz/run", element: <Page><QuizRun /></Page> },
      { path: "flashcards", element: <Page><Flashcards /></Page> },
      { path: "mock", element: <Page><MockSetup /></Page> },
      { path: "mock/run", element: <Page><MockRun /></Page> },
      { path: "review/:id", element: <Page><Review /></Page> },
      { path: "progress", element: <Page><ProgressPage /></Page> },
      { path: "about", element: <Page><About /></Page> },
      { path: "disclaimer", element: <Page><Disclaimer /></Page> },
      { path: "*", element: <Page><NotFound /></Page> },
    ],
  },
]);

export function App() {
  return (
    <ProgressProvider>
      <RouterProvider router={router} />
    </ProgressProvider>
  );
}
