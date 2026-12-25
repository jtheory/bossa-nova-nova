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

## Status
Working, with no backend: cast the two people, change or type any word, shuffle,
print a one-page chord sheet, or copy a link. The song is stored in the link itself.
Not built: accounts, saving to a server, ratings, public gallery.

```sh
bun install
bun run dev    # http://localhost:5173
bun test
```

## Modes
1. **Mad libs (default)** — multiple choice dropdowns per slot, curated word pools
2. **Free entry** — type your own words per slot, validated against stress/syllable constraints

## Stack
- Frontend: React + TypeScript + Vite (Bun)
- Backend: none yet; Supabase (Postgres + Auth + Edge Functions) planned
- Auth: planned, Supabase Auth + Google OAuth
- PDF: the browser's print dialog
- Claude API: Deferred — future enhancement

## Project files
- `TEMPLATE.md` — annotated AABA lyric template with slot definitions
- `DESIGN.md` — data structures, schema, rhyme logic, backend design
