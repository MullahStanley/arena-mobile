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

## Project rules
- Shared header/footer live in `src/routes/__root.tsx`; each page is its own route file — keeps every section crawlable with its own head().
- Alternate home-page palettes are scoped to the duplicate route's mounted marker in global CSS — preserves all existing pages while theming shared shell and portalled controls on that route only.
- Company copy that repeats (contact details, team, advisors) lives in `src/lib/site-content.ts` — one place to update.
- Pricing promises (savings rate, upfront cost, ownership years) live in `src/lib/savings.ts` with tests — they are customer-facing commitments.
- The estimator returns `monthlyLeasePayment` separately from savings and uses the KPLC bill as its baseline — prevents system leasing from being represented as consumption billing.
- Shared equipment and failover configuration lives in `src/lib/system-model.ts`; shared backup and resident-benefit sections consume it — keeps architecture explanations consistent across pages.
- Newsletter sign-ups use a shared footer form and a validated public server function with anonymous insert access restricted by a normalized-email and current-timestamps policy; subscriber reads stay private — validates direct submissions without exposing the mailing list.
- Estate enquiries share a validated schema and form for visits and suitability; anonymous access is insert-only and results require a site survey — keeps private enquiries separate from newsletter consent without inventing eligibility scores.
- Public server writes use a handler-created publishable client with no session persistence — enforces database access policies without privileged credentials.
- Resident interest uses one shared form for the invitation and shareable page, with private insert-only storage; session and submission flags contain no contact details — captures residents without repeatedly interrupting the same visitor or mixing newsletter consent.
