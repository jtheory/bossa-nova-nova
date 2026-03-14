# bossa-nova-nova

A web app that generates custom lyrics and a printable chord chart in the style
of a classic bossa nova standard — swapping genders, physical descriptions,
personalities, and pronouns for two people: the one being observed, and the one watching.

Inspired by the bossa nova tradition. Not affiliated with or derived from any copyrighted work.

## Alternate names considered
- nova-bossa
- de-ipanema
- passa-passa
- goes-walking
- ah-generator

## Concept
User describes two people:
- **Person A** — the one being admired (walks by, doesn't notice)
- **Person B** — the one watching (observes sadly, would give their heart)

The app generates new lyrics following an AABA structure and bossa nova meter,
with a printable chord chart for guitar. Users can save, rate, and publish to a public gallery.

## Modes
1. **Mad libs (default)** — multiple choice dropdowns per slot, curated word pools
2. **Free entry** — type your own words per slot, validated against stress/syllable constraints

## Stack
- Frontend: React + TypeScript + Vite (Bun)
- Backend: Supabase (Postgres + Auth + Edge Functions)
- Auth: Supabase Auth + Google OAuth
- PDF: TBD — deferred
- Claude API: Deferred — future enhancement

## Project files
- `TEMPLATE.md` — annotated AABA lyric template with slot definitions
- `DESIGN.md` — data structures, schema, rhyme logic, backend design
