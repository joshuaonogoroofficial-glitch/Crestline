# Project memory

## Product intent & audience

- Crestline Roofing & Exteriors — a Roofing & Exterior Coating Contractor serving Dallas–Fort Worth, TX.
- Marketing website for homeowners: re-roofs, hail/storm claim restoration, elastomeric exterior coatings.
- Lead capture focus: fast quote intake in hero, inspection scheduler closing the page.
- Phone CTA: (214) 555-0163. Promises: itemized written quote within 48 hours, $0 deposit until work begins, 25-year workmanship warranty, 4.9★ Google rating.

## Brand personality & voice

- Editorial, premium, bespoke — "not cookie cutter", production-worthy.
- Direct and confident; craftsmanship over discount. Copy emphasizes durability, transparency, no shortcuts.
- Uses long, precise headlines and subheads; decorative elements avoided in favor of clean typography.

## Visual design & UX direction

- Framework: Vite + React, Tailwind CSS, Lucide React icons, `@/` import alias.
- Color palette: Deep Charcoal Slate `#1E242B`, Architectural Alabaster `#F5F3EE`, Forest `#1F4E3D`, Copper `#C05621`. Sections alternate slate/alabaster top-to-bottom.
- Typography: Cormorant Garamond (upright editorial serif) for headlines, Plus Jakarta Sans for body.
- Strict anti-slop rules: NO arrow glyphs (→) on buttons; NO eyebrow pills above headlines; all CTA buttons stay on ONE horizontal line at 375px; zero horizontal scroll at 375px.
- Images: verified-working Unsplash residential EXTERIOR/ROOF photos only (no interiors, kitchens, stairs, or broken `?` placeholders). Verify URLs live before embedding.
- Components built: sticky slate nav w/ wordmark + phone + mobile hamburger; hero quote card (zip/phone/service dropdown); interactive roof material visualizer (4 materials swap home photo + roof tint/texture, floating spec card w/ rating bars + price + "Lock In This Material"); layered roof-deck cutaway (6 tappable layers with detail panel); before/after drag slider; project cards; review block w/ circular warranty stamp; inspection scheduler w/ clickable day/time slots.
- Forms: inline zip + phone validation; submissions persisted anonymously (insert-only) so no leads are lost.

## Decisions, constraints & rationale

- Single-page site composed of six ordered sections; alternates slate/alabaster backgrounds.
- Material visualizer uses photo swap + CSS tint/texture overlays rather than new image assets per material.
- Roof-deck cutaway built as layered vector geometry (interactive labels), not a raster illustration.
- Supabase used for lead storage (anonymous insert-only table) — chosen to guarantee submissions survive without backend auth flow.
- Image sourcing constrained to Unsplash by brief; Pexels was unavailable, so Unsplash was used throughout.

## Open questions & assumptions

- Business phone (214) 555-0163 is a placeholder unless confirmed.
- Project names (Southlake Estate, Highland Park) and the featured review (Renee & Paul D.) are illustrative; real testimonials/projects pending.
- Material price ranges and warranty terms are marketing figures; no final legal copy provided.
- Supabase credentials/table lifecycle assumed provisioned; no admin/auth or spam-protection strategy defined yet.