import { useEffect } from "react";

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === "8 Domains" ? title : `${title} — 8 Domains`;
  }, [title]);
}
