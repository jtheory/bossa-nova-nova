# bossa-nova-nova

A web app that generates custom lyrics and a printable chord chart in the style
of a classic bossa nova standard — swapping genders, physical descriptions,
personalities, and pronouns for two people: the one being observed, and the one watching.

An affectionate riff on "The Girl from Ipanema" ("Garota de Ipanema"): music by Antônio Carlos Jobim,
Portuguese lyrics by Vinicius de Moraes, English lyrics by Norman Gimbel. The original has one man
watching one girl; this lets anyone be either person. The song and its lyrics belong to their
rightsholders. This is a personal, non-commercial project, not affiliated with or endorsed by them.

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
with a printable chord chart for guitar. Users can print it or share it by link. Saving, rating and some form of gallery are ideas still being
considered; anything public would need an answer to moderation first.

## Status
Working, with no backend: cast the two people, change or type any word, shuffle,
print the song with its chord shapes, or copy a link. The song is stored in the link itself.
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
