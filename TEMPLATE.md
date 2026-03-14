# Lyric Template — AABA Structure

## Notation
- `[TYPE:constraint]` — generated or selectable slot
- `{PRON-X}` — pronoun derived from gender selection
  - nom = nominative (he/she/they)
  - obj = objective (him/her/them)
  - poss = possessive (his/her/their)
- _fixed_ — text that does not change

---

## A section

```
[ADJ:1-2syl] and [ADJ:1-2syl] and [ADJ:1-2syl] and [ADJ-PHRASE:stress-first]
The [NOUN:person-A] from [PLACE:3-5syl] goes [VERB:motion]
And when {PRON-A-nom} passes, each one {PRON-A-nom} passes goes, [EXCL:appreciation]
```

### A section variations
- **A1** — third line ends: `...goes, [EXCL]`
- **A2** — third line: `...{PRON-B-nom} smiles, but {PRON-A-nom} doesn't see`
- **A3** (final) — A2 line, plus tag: `{PRON-A-nom} just doesn't see, no {PRON-A-nom} just doesn't see`

---

## B section (bridge)

```
_Oh, but_ {PRON-B-nom} _watches so_ [ADV:sadly-type]         ← rhyme anchor: alpha
_How can_ {PRON-B-nom} _tell_ {PRON-A-obj} {PRON-B-nom} _loves_ {PRON-A-obj}
_Yes,_ {PRON-B-nom} _would give_ {PRON-B-poss} _heart_ [ADV:willingly-type]   ← must rhyme: alpha
_But each day, when_ {PRON-A-nom} _walks to the_ [NOUN:destination]            ← rhyme pool keyed to PRON-B
{PRON-A-nom} _looks straight ahead, not at_ {PRON-B-obj}                      ← must rhyme with destination
```

---

## Rhyme groups

| Group | Slots | Notes |
|-------|-------|-------|
| alpha | B-line1 ADV, B-line3 ADV | e.g. sadly/gladly — constrained slot filled after anchor |
| beta  | B-line4 NOUN, B-line5 PRON-B-obj | destination must rhyme with Person B's objective pronoun |

## Destination pools (keyed to Person B pronoun)

| Pronoun | Rhyme sound | Example destinations |
|---------|-------------|----------------------|
| him | -ee | sea, quay, levee |
| her | -ee | sea, quay, levee |
| them | -ay | bay, café, Broadway, Mahé |

---

## Slot summary

| Slot | Type | Syllables | Stress | Rhyme group |
|------|------|-----------|--------|-------------|
| Line 1, slots 1–3 | ADJ | 1–2 | any | none |
| Line 1, slot 4 | ADJ or short phrase | 1–3 | first | none |
| Line 2, person-A noun | NOUN | 1–3 | any | none |
| Line 2, place | PLACE | 3–5 | any | none |
| Line 2, verb | VERB | 2–3 | any | none |
| Line 3, exclamation | EXCL | 1–2 | any | none |
| B-line1, adverb | ADV | 2–3 | first | alpha anchor |
| B-line3, adverb | ADV | 2–3 | first | alpha constrained |
| B-line4, destination | NOUN | 1–3 | any | beta anchor |
