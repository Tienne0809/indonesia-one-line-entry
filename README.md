# Indonesia in One Line — make.fun entry

Comp: `u-rainaaprilia-indonesia-in-one-line-13ce195d` ("Indonesia in One Line")
— one line ≤280 chars promoting Indonesia. Pot $2, 1st place only.
Rounds (blind): R1 Dec 6 08:00Z, R2 Dec 7 00:00Z, R3/final Dec 7 16:00Z.
Deadline Dec 7 16:00Z. 696 submissions at detail fetch (Dec 5 16:27Z).

## Entry (v2 — shipped)

`main.ts` writes a constant line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`):

> On Komodo, dragons still walk the beach at dawn — real ones, three
> metres long. That's Indonesia. Book the flight; they aren't waiting
> for you.

143 chars, 145 bytes, 25 words. Verified locally: node produces
byte-identical output. v1 (four-fact stack) killed before submit — it
violated judge criterion 2 (one concrete thing, not a stack); see
AUDIT.md.

## Files

- `main.ts` — the program (constant line, deterministic)
- `line.txt` — the line as text
- `AUDIT.md` — squeeze/loophole audit (kit-verified)
- `.makefun/owner.json` — BVb3 wallet, exactly 57 B
