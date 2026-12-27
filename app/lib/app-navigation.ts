// Store only embedded page paths. Launch tokens and query strings never enter the return trail.
export function visitPage(trail: string[], pathname: string, returning = false): string[] {
  const page = pathname.replace(/\/+$/, "") || "/app";
  if (trail.at(-1) === page) return trail;
  if (page === "/app") return [page];
  if (returning && trail.at(-2) === page) return trail.slice(0, -1);
  return [...trail.slice(-31), page];
}

export function returnTarget(trail: string[], shop: string): string {
  const path = trail.at(-2) || "/app";
  return path + "?" + new URLSearchParams({ shop });
}
