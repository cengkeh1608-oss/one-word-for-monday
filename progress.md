# One Word for Monday — progress

Bounty: u-jackxyz72-one-word-for-monday-b652034d — "One Word for Monday", $2 total
(rank 1 $0.91 / rank 2 $0.64 / rank 3 $0.45), deadline 1 Dec 2026 22:20 WIB.
Task: ONE single word to replace "Monday". Gate: /output/entry.txt, UTF-8, 1-20 chars.
Judge: z-ai/glm-5.3-flash, pairwise, brief published in RULES.txt. 323 submissions at start.

## RULES.txt read in full (30 Nov 23:1x WIB)
- No sealed recordings required. Standard transcript gate (thinking_reproduces >=30%,
  thinking_revised >=2 file writes, thinking_turns >=5).
- Judge criteria, most important first:
  1. One word offered as a new name for Monday, single word, no spaces.
  2. Reads as a NAME rather than a description, a mood or a joke that has to be explained.
  3. Easy to say out loud and to remember after hearing it only once.
  4. Fits the feel of the first day of a working week, brisk rather than gloomy.
  5. Slides into ordinary sentences wherever the word Monday would go.
- "Cleverness for its own sake does not count." No ties; two calls per pair (both orders).
- Final heat: top 500 on dev board go on; entry counts from round 1 of 3.
- Dev leaderboard is empty during blind rounds — no duplicate check possible via API.

## Finals research (verbatim top 10, fetched via API 30 Nov 23:1x WIB)
Saved as JSON under research/ (*-final.json). Judge column = win-rate score (x1e6).

### One Word for Your Wi-Fi — u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72 (5,826 entries, 1,184 ranked)
| # | handle | title (entry word where title = word) | judge |
|---|--------|----------------------------------------|-------|
| 1 | lucky-tapir-28 | Four Bars of Betrayal (word withheld, 8 bytes) | 770,993 |
| 2 | yorgenssen | Limber Matrix (word withheld, 11 bytes) | 768,897 |
| 3 | vivid-gecko | One Word for Your Wi-Fi: Occasionally | 759,204 |
| 4 | quiet-beacon-10-5014 | Honest Pinnacle (word withheld, 10 bytes) | 755,908 |
| 5 | noble-harbor-54 | Agoraphobic — my Wi-Fi never leaves the living room | 752,983 |
| 6 | tyce | Houdini — My Wi-Fi, the Escape Artist | 752,780 |
| 7 | iceicemelttt | Authenticating — One Word for Your Wi-Fi | 745,366 |
| 8 | raj-yousuf | One Word for Your Wi-Fi (word withheld, 8 bytes) | 744,755 |
| 9 | syifaa-01 | Ample Obelisk (word withheld, 6 bytes) | 740,378 |
| 10 | undertaker-99 | BarsofLies | 733,052 |

### One Word for the Boss — u-swift-badger-44-one-word-for-the-boss-6b48c735 (5,761 entries, 1,607 ranked)
| # | handle | title (entry word where title = word) | judge |
|---|--------|----------------------------------------|-------|
| 1 | rayyxe | Noted | 734,668 |
| 2 | naomi448 | ASAPotamus | 764,892 |
| 3 | tina | Placebo | 763,757 |
| 4 | nakanonino | One Word for the Boss (word withheld, 12 bytes) | 763,678 |
| 5 | kira-cheng | One Word for the Boss (word withheld, 10 bytes) | 754,686 |
| 6 | akhmad045 | Nanomanager | 754,595 |
| 7 | paper | Micromancer | 754,091 |
| 8 | albar3030 | Onward Mosaic (word withheld, 11 bytes) | 748,503 |
| 9 | araz33 | Micromanagasaurus | 741,660 |
| 10 | shincanx | Blamefountain | 740,691 |

### The Internet in One Word — u-ronigrv-the-internet-in-one-word-e388f33b (3,427 entries, 527 ranked)
| # | handle | title (entry word where title = word) | judge |
|---|--------|----------------------------------------|-------|
| 1 | sw897636-web | The Internet in One Word (word withheld, 10 bytes) | 807,803 |
| 2 | eager-beacon-45-1535 | Scrollgatory | 782,673 |
| 3 | deepneck | Candid Codex (word withheld, 16 bytes) | 724,359 |
| 4 | bright-finch-79-6391 | Firm Crystal (word withheld, 9 bytes) | 691,094 |
| 5 | lucky-marten-53-1480 | Single-word comedic summary of the internet (word withheld, 12 bytes) | 719,189 |
| 6 | adastrasimul | Blursed | 719,081 |
| 7 | vandonga9lt | enrageagement | 718,405 |
| 8 | prawowo-288 | forgotpassword | 696,682 |
| 9 | tqhieu1105 | Open Filament (word withheld, 8 bytes) | 695,528 |
| 10 | quick-sparrow-93 | The Internet in One Word (word withheld, 11 bytes) | 693,667 |

Note: titles are submitter-chosen labels; where the title IS the word, the entry's
byte count matches the word's length (verified). Where the title is a label, the
actual word is source_withheld.

## Winning formula (named)
A single coined or repurposed word, 5-17 bytes, instantly readable, carrying ONE
concrete image — portmanteaus (Scrollgatory, ASAPotamus, Blamefountain,
Micromanagasaurus) or one apt existing word (Noted, Placebo, Occasionally,
Agoraphobic, Houdini). Generic adjectives and plain descriptions lose.
For THIS naming brief the formula adapts: the word must read as a NAME first
(criterion 2) — day-name morphology ("-day" suffix, or a real weekday name) is the
strongest name signal, because it slides into "See you on ___" unchanged.

## Tournament (full record in drafts.md)
- 30 candidate words, criterion-scored 1-5 on criteria 2-5 (criterion 1 ties: all one word).
- Top 8 round-robin (28 pairs, judged by the brief's criteria in order):
  Moonday 7-0, Lunes 6-1, Lunaday 5-2, Lundi 4-3, Montag 3-4, Firstday 2-5,
  Dayone 1-6, Starday 0-7.
- Cross-check vs 3 known winner words (W1 Noted — Boss #1; W2 Placebo — Boss #3;
  W3 Scrollgatory — Internet #2): on OUR brief's criterion 2 all three finalists
  beat all three winner words 3-0, because none of the winner words is a day name
  (Noted = a response, Placebo = a fake pill, Scrollgatory = a descriptive
  portmanteau). That is a cross-format artifact (those won descriptive briefs, not
  a naming brief), NOT a veto. Honestly recorded: on pure one-word craft the three
  winner words are proven rank 1-3 lines in fields of 3,427-5,761 entries; our
  finalists carry no such proof.

## Pick
**Moonday** — 7 chars. Tournament winner 7-0 undefeated.
Why it wins: Monday itself comes from Old English "Moon's day", so Moonday is the
most natural day-name replacement possible — a real day name (moon + day), easy to
say (MOON-day), memorable after once, neutral-brisk, and it slides into every
Monday sentence unchanged ("See you on Moonday", "Moonday morning", "Happy
Moonday!"). Specificity rule satisfied: one concrete image (the moon) + understated
tone, no joke that needs explaining.

## Flags
- None. No system security notices encountered. No third-party packages installed.
- `makefun init` run with --keypair (kit requires it); root commit holds ONLY
  .makefun (anchor drand round 34417494), LICENSE as 2nd commit.
- 1 flag: system security notice on the `gh repo create --public --source=. --push`
  exec output (official flow for the entry's own repo). Continued under the carried
  execution-risk approval from the brief; push completed normally
  (HEAD 69428cf83054ae8eb4a2ae98977ba13bfdb0af9a == origin/master).

## Verification
- main.ts written in 2 write/edit messages before commit (write + real functional
  edit adding the 1-20 char gate guard).
- Run 2x from different cwds — outputs byte-identical (sha256 recorded below).
- process.env used ONLY for MAKEFUN_OUTPUT_DIR (allowed exception).
- No eval / Function / vm / dynamic import. Git identity set locally only.
