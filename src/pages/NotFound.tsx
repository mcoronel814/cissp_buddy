import { ButtonLink } from "../components/Button";
import { Panel } from "../components/Panel";
import { useTitle } from "../hooks/useTitle";

export default function NotFound() {
  useTitle("Not found");
  return (
    <Panel title="404">
      <p className="text-sm">That path is not in this app.</p>
      <ButtonLink to="/" className="mt-4" kind="primary">
        Home
      </ButtonLink>
    </Panel>
  );
}
