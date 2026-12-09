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

## Landing page
- All checkout CTAs use `BuyButton` with `CHECKOUT_URL` from src/lib/offer.ts — affiliate link must stay unmodified (no UTM appended) to protect affiliate tracking.
- Meta Pixel lives in src/lib/meta-pixel.ts, default ID in code, overridable by `VITE_META_PIXEL_ID`; CTA click fires InitiateCheckout, never Purchase (purchase only confirmable by Ticto).
- Landing motion uses native observers in `use-landing-motion.ts`; reduced motion disables entrances and parallax to keep content readable without heavy libraries.
- Responsive WebP asset pointers provide 640/1280 image sources; keep the first image eager and later images lazy to minimize mobile transfers.
- The single mobile checkout bar appears only after the hero exits and when no inline checkout CTA is visible, preserving access without covering another CTA.
- Render every visible price with the shared landing Price component and metadata with FULL_PRICE_LABEL from offer.ts, keeping the full commercial terms consistent without changing Pixel event values.
