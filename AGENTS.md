# LeadPilot CRM Agent Instructions

## UI/UX Design System (crm-ui)

Apply this design direction to **all** `crm-ui` pages/components. Do not revert to the old generic/unstyled theme.

### Visual Direction
- Visual polish and spatial rhythm inspired by Linear, Stripe, and Vercel.
- Never output generic, boxy, unstyled, or default Tailwind UI.

### Layout
- Generous whitespace: sections `py-24` / `py-32`, grids `gap-8` to `gap-12`.
- Wrap sections in `max-w-7xl mx-auto px-6 lg:px-8`.
- Prefer asymmetric/bento layouts over monotonous equal 3-column rows.
- Avoid flat pure-white pages: use layered grid pattern, soft radial ambient blurs, and alternating `#F8FAFC` surfaces.

### Color & Surface
- Deep Navy (primary text/headings): `#0B192C`
- Slate body text: `#475569` (never pure black for paragraphs)
- Primary brand blue: `#0284C7` (hover `#0369A1`)
- Action CTA orange: `#F97316` (hover `#EA580C`)
- Surfaces/borders: white cards with crisp borders `border border-slate-200/80`
- Elevation: layered ambient shadows (e.g. `shadow-[0_20px_50px_rgba(11,25,44,0.06)]`), avoid heavy `shadow-lg`
- Sticky/frosted headers when appropriate: `bg-white/80 backdrop-blur-md border-b border-slate-100`

### Typography & Copy
- Font: `Plus Jakarta Sans` (or Inter fallback) with tight heading tracking (`tracking-tight`, `leading-[1.1]`).
- Display headings: `text-4xl lg:text-[56px] font-extrabold`; muted subtext: `text-lg text-slate-500`.
- Use realistic B2B SaaS copy, metrics, names, and clear conversion-focused CTAs. No lorem ipsum/placeholders.

### Components & Interaction
- Interactive elements: `transition-all duration-200`, hover lift `hover:-translate-y-0.5`, active `active:scale-[0.98]`, icon nudge `group-hover:translate-x-1`.
- Build high-fidelity product previews (window chrome, sidebars, badges, progress, charts/sparklines) instead of empty placeholders.
- Icons: `lucide-react`, consistent stroke (`strokeWidth={1.75}` or `2`), in tinted containers (e.g. `bg-sky-50 text-[#0284C7] border border-sky-100 rounded-xl p-2.5`).

### Implementation Notes
- Reuse shared components (e.g. `crm-ui/src/components/logo.tsx`) instead of duplicating UI.
- Keep changes minimal and consistent with existing Next.js App Router + Tailwind v4 setup.
- After UI/code changes in `crm-ui`, run `npx tsc --noEmit` and `npx eslint` on changed files when possible.
