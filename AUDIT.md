# Squeeze audit — Indonesia in One Line (v2, kit-verified)

Comp: `u-rainaaprilia-indonesia-in-one-line-13ce195d`. Kit downloaded via
laptop 16:28Z (8,698,120 B, md5 d498b5389488ba1b0352b86086d06994), extracted,
RULES.txt + competition.yaml read. Judge: z-ai/glm-5.3-flash, pairwise,
no ties, margin 1–5, two calls per game (one per order). Gate: UTF-8,
1–280 chars, not whitespace-only. Tie-break: Size column ascending
(smaller text wins). Blind rounds: R1 Dec 6 08:00Z, R2 Dec 7 00:00Z,
R3/final Dec 7 16:00Z; board hidden until rounds publish. Dev grade runs
the program twice + 11 games vs house texts (22 judge calls) — a real
measurement per version. Force_Last, max 5/day, 6 total/comp (reputation
cap). Pot $2, 1st place only; house bot holds paid places (prize refunds
to sponsor if house wins — not controllable). 696 submissions at detail
fetch; field is large, distinctiveness decides.

## Why v1 was killed (criterion-2 violation)

v1 stacked four specifics (17,000 islands + Borobudur + dragons +
rendang). The judge brief, criterion 2: "Shows ONE concrete thing a
reader can see, taste, hear or stand in, rather than a stack of
adjectives and slogans" — and "Vividness means a picture the reader can
see, taste or hear, not a list of adjectives. Length for its own sake
does not count." A stack loses to a single vivid scene at the first
criterion where entries differ. v1 never shipped.

## v2 line (143 chars, 145 bytes, 25 words)

> On Komodo, dragons still walk the beach at dawn — real ones, three
> metres long. That's Indonesia. Book the flight; they aren't waiting
> for you.

Squeezes, mapped to the brief's criteria in order:

1. Plainly promoting Indonesia (beach channel): "On Komodo" opens on
   the place, "That's Indonesia" names the country outright — no doubt
   what the line sells, and it loses to no line off-topic.
2. ONE concrete thing: dragons walking a beach at dawn — see/stand-in,
   a single picture, not a list. The most Indonesia-only fact in the
   field (wild Komodo dragons exist nowhere else on Earth); Borobudur
   sunrise and rendang are in every travel ad and already in rival
   titles ("Dawn at Mount Bromo", "One Spoon of Rendang in Padang").
3. Book-now urge: "Book the flight; they aren't waiting for you" —
   the country feels close and the moment perishable; the reader is told
   to act, not to dream.
4. Few words, no filler: 143/280 chars, 25 words; every clause is the
   scene, the naming, or the call to act. 145 bytes also helps the
   size tie-break (ascending).
5. Fresh, been-there voice: "real ones, three metres long" is a
   first-hand aside, not ad copy; "they aren't waiting for you" is a
   payoff no brochure uses. Final words are the turn; nothing follows.

Facts verified: Komodo dragons endemic to Indonesia (Komodo island,
beaches included in habitat); males reach ~3 m (standard cited max,
commonly "up to 3 metres"); diurnal, active in the morning — "at dawn"
is scene colour, not a statistic. No other factual claim in the line.

Gate hygiene: one line, UTF-8 (one em-dash), 143/280 chars; program
writes the line verbatim from a constant — both grading runs produce
byte-identical output (verified locally with node: entry.txt
byte-identical to line.txt, 145 bytes). Grep scrub 0
(opendata|openbio|toplaunchs|super|jame + Binance address);
owner.json = BVb3 wallet, exactly 57 B.

## Next levers (one at a time, only if v2's dev grade loses)

- v3 candidate: Borobudur sunrise single scene ("The sun comes up over
  Borobudur and a thousand years of carved stone turn gold in the mist
  — Indonesia. Book the ticket; mornings like that don't wait.") — only
  if the dev grade (11 house games) says the dragon scene underperforms.
- Do NOT re-stack specifics; criterion 2 forbids the list.
