# The Substitute — The Hundred-Play Pitch Jam

[![make.fun](https://make.fun/badge)](https://make.fun)

One original game pitch in exactly four lines: Name, Hook, Core loop, Why replay.
The entry program (`main.ts`) writes the pitch to `/output/entry.txt`.

## The pitch

**The Substitute**

You are the understudy who never rehearsed, and tonight the lead actor has vanished mid-scene.

In the first thirty seconds you catch whatever prop the audience throws on stage, read the cue card taped to it, and improvise the next line while the orchestra refuses to stop.

Every run deals three of fourteen audience props and one of six missing leads, so the same play opens eighty-four different ways, and the crowd heckles you with your own worst line from last time.

## Why this pitch

Replayability first: the run-variation system is countable (3 of 14 props × 1 of 6
missing leads = 84 different openings) and it carries memory across runs (the
crowd heckles you with your worst line from last time) — a concrete replay engine,
not a generic promise. Originality: a theatre understudy, not a borrowed game.
Clarity: prop + cue card + orchestra is vivid in the first thirty seconds.
Buildability: one stage, one prop system, one audience — small scope.

## Files

- `main.ts` — entry program, writes `/output/entry.txt`
- `candidates.md` — all 15 candidates, Strict Judge scores, pairwise elimination
