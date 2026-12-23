<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

Keep shareable filters in URL search params and appearance toggles in page-local state; filters describe content while themes change presentation.

Keep the reference portfolio's light/dark tokens scoped to its page wrapper; appearance must not mutate document-wide state.
Use current-project asset pointers for transferred portrait and resume bytes so downloads remain same-origin.
Keep project filters as TanStack Links with search parameters and the projects anchor so category links are shareable.
Keep the contact section on direct links until a verified form delivery path is configured; never ship a form that only opens an email draft.
Keep the online section's dark palette scoped to `.online-section` and use Simple Icons SVG paths for social brands (Lucide for LinkedIn); this isolates the requested styling and keeps icons local.
Render home social links from the same social destination list as the online section; shared data prevents destinations drifting between sections.
Keep skills logos as local Simple Icons SVG paths with generic Lucide symbols for unrepresented technologies; avoid remote logo requests and invented brand artwork.

Keep favicon artwork and its device-size variants in public/ and reference them in the root head; all pages must share the same portfolio icon.

Keep current-section navigation in page-local state derived from section positions; it is presentation only and must preserve existing anchor destinations.

Strip the default project filter from generated URLs while preserving non-default categories; default content should not clutter the homepage address.
