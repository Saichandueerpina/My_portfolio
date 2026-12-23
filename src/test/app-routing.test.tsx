import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("keeps the default homepage address free of the all-projects parameter", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.buildLocation({ to: "/", search: { project: "all" } }).href).toBe("/");
  });
  it("preserves a selected project category in shareable links", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.buildLocation({ to: "/", search: { project: "ai-ml" }, hash: "projects" }).href).toBe("/?project=ai-ml#projects");
  });
});
