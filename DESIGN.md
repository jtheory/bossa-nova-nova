# Design Document

## Stack
- **Frontend**: React + TypeScript + Vite (Bun as runtime/package manager)
- **Backend**: Supabase (Postgres + Auth + Edge Functions)
- **Database**: Supabase Postgres
- **Auth**: Supabase Auth + Google OAuth
- **PDF**: TBD (client-side or Edge Function — deferred)
- **Claude API**: Deferred — future enhancement, not in initial scope

---

## Experience

The product is a gift: a song sheet about two particular people that someone can play.

1. **Cast** — who walks by, who watches, and an optional dedication.
2. **Write** — the finished song is on screen from the start. Red words can be changed:
   pick from the list or type your own. Syllable advice never blocks.
   Shuffle leaves chosen words alone and can be undone.
3. **Give** — print it (two pages with chord shapes, one with chord names), or copy a link that opens as a finished song with
   "Make your own version" as the way in for the next person.

The printout (A4 or Letter) is the main output: people play from paper. Phones should work well
for writing and sharing, but playing from one is not a design target.

Word rules live in `src/lib/song.ts`. Red always means "you can change this".

---

## Generation modes

1. **Mad libs (default)** — multiple choice dropdowns per slot, curated word pools
2. **Free entry** — user types their own words per slot, with a syllable hint against the slot's range

---

## Data model — Slot schema

```json
{
  "id": "string",
  "line": "number",
  "position": "number",
  "type": "ADJ | ADV | NOUN | VERB | EXCL | PLACE",
  "syllables_min": "number",
  "syllables_max": "number",
  "stress_position": "first | last | any",
  "rhyme_group": "string | null",
  "rhyme_role": "anchor | constrained | null"
}
```

---

## Rhyme group logic

1. Identify all rhyme groups in the template
2. Fill **anchor** slots first (from word pool or user input)
3. Fill **constrained** slots by filtering word pool to words that rhyme with the anchor
4. **Beta group** (destination/pronoun): destination pool is pre-keyed by Person B's pronoun
   - him/her → -ee sound pool
   - them → -ay sound pool

---

## Pronoun handling

Person A and Person B pronouns selected independently:

| Label | Nominative | Objective | Possessive |
|-------|-----------|-----------|------------|
| he | he | him | his |
| she | she | her | her |
| they | they | them | their |

All pronoun references in template are derived from selection at generation time, never hardcoded.

---

## Word pools (per slot type)

Each slot type has a curated pool. Mad libs mode presents ~4 choices drawn from the pool.
Typed words get a syllable hint; they are never rejected.

Pools to build:
- `ADJ` — physical & personality descriptors, 1–2 syl
- `ADJ-PHRASE` — short phrases for slot 4 of line 1, e.g. "always laughing", "kind of angry"
- `NOUN:person-A` — nouns for the observed person, e.g. girl, boy, kid, one, soul
- `PLACE` — pre-generated 3–5 syllable place names that scan naturally
- `VERB:motion` — walking, wandering, drifting, floating, gliding
- `EXCL:appreciation` — ah, ooh, wow, damn, hey, whoa (1–2 syl)
- `ADV:sadly-type` — sadly, quietly, wistfully, longingly (rhyme anchor pool)
- `ADV:willingly-type` — gladly, quickly, fully (rhyme-constrained pool)
- `NOUN:destination` — keyed to pronoun rhyme sound (see TEMPLATE.md)

---

## Backend persistence

```sql
users         (id, email, auth_provider, created_at)
generations   (id, user_id, slots_json, lyrics_text, created_at)
ratings       (generation_id, user_id, stars)
```

Gallery: still being thought through. The first idea was a public view, no auth required to browse,
sortable by rating. Open question: no unmoderated posts from strangers, and no appetite for
ongoing moderation work.

---

## Chord chart

Chords are fixed (standard bossa nova changes — Dm7, G7, Cmaj7, etc.).
Chord positions are mapped to line/beat markers in the template.

PDF layout:
- Chord name printed above the syllable where the change lands
- Lyrics in a clean, readable font
- Page formatted for letter/A4, print-friendly

---

## Claude API integration

Generation prompt strategy:
- Pass slot schema + word pools + pronoun selections
- Instruct model to fill slots respecting syllable/stress constraints
- Return structured JSON (one value per slot ID)
- Post-process: validate syllable counts, check rhyme group coherence
- Re-prompt if validation fails (max 2 retries)

Do NOT pass original song lyrics into the prompt. Describe meter and structure only.
