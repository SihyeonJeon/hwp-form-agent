# hwp-form-agent

An agent that fills in Korean public application forms, with every tool call traced in Sentry and every cell of the result checked by code.

Korean ministries and cities publish their application forms as `.hwp` and `.hwpx` files: grids of merged cells where labels, printed hints, choices and answer boxes sit side by side. The agent gets a blank form and a short brief about an invented applicant. It has to return the same form, filled in.

An answer key for each form was written and sealed before the runs counted here. It names each cell that needs an answer, the facts that answer must hold, and the printed cells that must stay as they are. So for every green trace there is a second reading: which cells are right.

One form, filled in by three versions of the agent, with every write beside what Sentry and the key say about it: [the replay page](https://sihyeonjeon.github.io/hwp-form-agent/replay/). No login is needed.

## Run it

On a fresh Linux box with git and Docker (8 vCPU, 16 GB of memory for the small model, 32 GB for the larger ones):

```bash
bash bench/box.sh run gemma-4-E4B-it moleg-law
```

It builds the image, downloads the four forms that aren't in this repository, downloads the model, starts the model server, runs the agent once and prints the score. The run is saved under `runs/`. Models are listed in `agent/models.json`, forms in `forms/forms.json`.

`node bench/live.mjs` with the same options as `bench/run.mjs` makes the same run and prints each model call and tool call as it happens, then the score.

### Check it without a Sentry account, a GPU or Docker

Node 24, `git` and `jq` are enough, and nothing is installed. From a clone:

| Command | What you see |
|---|---|
| `cat keys/SEAL*.txt \| grep -v '^#' \| sha256sum -c --ignore-missing` | `OK` for every form, brief and key in the clone, against the hashes recorded before the runs counted with them, and for the scorer's rules against their latest recorded hash. The four forms that aren't here are skipped |
| `node bench/readbacks.mjs --logs` | from the spans Sentry returned: wrong writes by span status, the cost Sentry shows, and last the number of spans whose status differs from the run's own log (0) |
| `node bench/figures.mjs --check` | every quoted figure, read again from `results/`, then `all figures as saved` |
| `node bench/rolestest.mjs` | the rule for printed cells on the invented tables, then `all passed` |

One run is one folder under `runs/`. In `runs/hhb/hhb-all3-claude-haiku-5-5-uiwang-sns-r1`, `score.json` has every cell with its verdict, `calls.jsonl` every tool call with what it did to the form, and `events.jsonl.gz` the whole conversation.

With Docker, and still no GPU or Sentry account, score every saved run again without a model. It ends with `every saved run scores as recorded` when all of them match. Four blank forms are downloaded for it. The server for `gangjin-startup` doesn't answer from every country. Without that file its 15 runs are left out, and the last line is `all 745 other saved runs score as recorded`:

```bash
bash bench/box.sh rescore
```

`sentry/exports/*.json.gz` holds the spans of nine batches as Sentry returned them, read back between 2026-12-23 23:14 and 2026-12-24 02:59 UTC, with the conversation texts left out. `node bench/readbacks.mjs` recounts wrong writes by span status and the cost Sentry shows from these files alone, and with `--logs` it holds every tool span against the run's own log. Set A is `hqa` and `hha`, set B `hqb` and `hhb`, set C `hhc`. For `b3`, the first Qwen4 runs, the spans give 171 wrong writes and `results/checks-v0.md` 169: three replacements were judged differently when the logs were replayed later. The tables use the replay.

To send traces, set `SENTRY_DSN`, `SENTRY_ENVIRONMENT` and `SENTRY_ORG` first. Without a DSN nothing is sent and the run is the same.

## v0

v0 is the first working setup, kept unchanged as the baseline.

| Part | Setting |
|---|---|
| Harness | pi 1.11.0, built-in tools off, thinking off |
| Tools | seven tools of rhwp 0.9.1 over MCP: `hwp_open`, `hwp_doc_text`, `hwp_doc_tables`, `hwp_doc_set_cell`, `hwp_doc_replace_text`, `hwp_doc_save`, `hwp_close` |
| Tool left out | `hwp_set_checkbox` was hidden from the model. It ticks a printed □. Three required cells of `farm-story` hold check boxes of another kind, form controls, which this tool doesn't reach and v0 has no other tool for |
| Task | one Korean sentence: fill in this form completely from `brief.md` and save it as `filled` |
| Local models | llama.cpp b13642 on CPU, context 32,768, output limit 8,192, temperature 1.0, top-p 0.95, top-k 64 |
| Limit | 900 seconds a run |

The whole setup is in `agent/versions/v0.json`.

## v0 results

Five runs of each model on each of the five development forms, 25 runs a model. A run that saved no file counts as zero right cells.

| Model | Where it ran | Green in Sentry | Required cells right | Fully right runs | No file | Median time of a run |
|---|---|---|---|---|---|---|
| Qwen4 35B A3B (UD-Q3_K_XL) | llama.cpp, 16 vCPU | 25 of 25 | 320 of 410 (78%) | 2 | 2 | 383 s |
| Gemma 4 E4B (Q4_0) | llama.cpp, 8 vCPU | 25 of 25 | 6 of 410 (1.5%) | 0 | 5 | 70 s |
| Claude Haiku 5.5 | Anthropic API | 25 of 25 | 328 of 410 (80%) | 1 | 2 | 27 s |

Fully right means every required cell is right and no other cell was written wrongly. The key for `seoul-park` leaves out a timetable that sits inside a cell of its plan page. One of the two fully right Qwen4 runs is on that form, and its timetable is blank. The three `farm-story` cells v0 has no tool for are part of the 410, 15 of them for each model.

The signal tables are in `results/`: for each thing a trace shows, how many wrong runs and wrong writes it finds and how many it misses. Every cell that isn't right is listed there with what was written and what the key asks for. Five more Qwen4 runs on 8 vCPU are kept apart, and `runs/excluded.json` lists every run left out of the tables, with the reason for each.

## The switches

Each switch is off in v0 and was run alone, then with the others. The rules in them come from the blank form, the calls and the saved file. None of them reads a key or names a form, and `agent/extensions/fixes.mjs` holds them all.

| Switch | What it does |
|---|---|
| F1 | tells the model which cells are printed labels and instructions, and refuses a write over one. The refusal names the cell that takes the answer |
| F2 | shorter tool results, and a compaction setting that fits a 32,768-token context |
| F3 | before the agent finishes: is there a file, does it differ from the blank form, which hints and signature lines are still open. The list goes back to the model once |
| F4 | shows rhwp's own `hwp_set_checkbox`. It ticks a printed □ and doesn't reach form controls |
| F4b | adds `form_tick_box`, a tool written here that ticks form-control boxes through rhwp's `hwp_set_form_value_in_cell` |
| F5 | names the cells that hold another table, and the tool that reaches the text inside |
| F7 | a replacement that changes nothing comes back as a failure. The third identical call in a row is refused, and the sixth ends the run |

F4 and F4b change the tool set, so each has its own row. "All" is F1, F2, F3, F4b, F5 and F7.

"All 2" is All with four changes of wording, each from a failure in the runs of All:

1. A search for the caption of a check-box control gets the name of `form_tick_box` and the cell in its answer.
2. A run that repeats one call is told to save first, and it isn't ended while no file is saved.
3. `form_tick_box` says when a box is a printed character and which tool changes it. It also answers to the name with rhwp's prefix.
4. The note about inner tables says that their empty cells can't be filled, and that the content belongs in the text of the outer cell.

"All 3" is All 2 with repairs for faults that showed on invented tables and with a stand-in model:

1. F1 reads a printed unit or placeholder that a field name or a column head names (`명`, `- -`, `@`, `~`) as a place to write (rule in `docs/roles.md`). A printed text that can be a default value is left undecided, and a write there goes through. On 28 invented tables that the rule was never fitted to, it refuses 15 of 139 cells a person fills in and leaves 33 of 138 printed cells open. (`node bench/rolestest.mjs` prints 35 of 140 for these tables: it also counts two open cells that can be read either way.)
2. F1 knows the form before it judges a write, also when the model opens and writes in one message.
3. F3 looks for the file under the name the task gives, and reports changes made after the last save.
4. F7 ends a run at the sixth identical call with a file. If none was saved, the agent saves the document as the model's own calls left it, and the trace says so in `form.check.saved_by_agent`. When the form was opened more than once, the copy with the last change is saved. A run that never opened a form ends there too, without a file.

## What the switches changed

The five development forms, the same limits as v0. On Haiku, v0 was run again in the same batch, so its row differs from the first table.

Claude Haiku 5.5, five runs a form:

| Version | Runs | Required cells right | Fully right runs | Labels and instructions changed in the files | No file | Median time | Median input tokens |
|---|---|---|---|---|---|---|---|
| v0 | 25 | 318 of 410 (78%) | 2 | 40 | 1 | 30 s | 161k |
| F1 | 25 | 352 of 410 (86%) | 7 | 0 | 1 | 32 s | 192k |
| F2 | 25 | 315 of 410 (77%) | 3 | 33 | 3 | 26 s | 107k |
| F3 | 25 | 356 of 410 (87%) | 4 | 35 | 0 | 29 s | 184k |
| F4 | 25 | 341 of 410 (83%) | 0 | 28 | 1 | 30 s | 185k |
| F4b | 25 | 352 of 410 (86%) | 6 | 35 | 1 | 30 s | 153k |
| F5 | 25 | 335 of 410 (82%) | 2 | 28 | 1 | 31 s | 167k |
| F7 | 25 | 337 of 410 (82%) | 1 | 34 | 1 | 28 s | 154k |
| All | 25 | 399 of 410 (97%) | 12 | 8 | 0 | 30 s | 179k |
| All 2 | 25 | 398 of 410 (97%) | 13 | 3 | 0 | 28 s | 142k |
| All 3 | 25 | 396 of 410 (97%) | 13 | 7 | 0 | 30 s | 167k |

Qwen4 35B A3B on 16 vCPU. F2 alone ran on `seoul-park` and `farm-story` only, for as long as the box lasted. All 3 has four rounds, not five, because the provider stopped several sandboxes. In the same four rounds All has 284 of 328 cells right and 12 fully right runs:

| Version | Runs | Required cells right | Fully right runs | Labels and instructions changed in the files | No file | Median time | Median input tokens |
|---|---|---|---|---|---|---|---|
| v0 | 25 | 320 of 410 (78%) | 2 | 36 | 2 | 384 s | 191k |
| F2 | 2 | 32 of 38 (84%) | 1 | 5 | 0 | 694 s | 599k |
| All | 25 | 362 of 410 (88%) | 16 | 0 | 2 | 305 s | 129k |
| All 3 | 20 | 293 of 328 (89%) | 11 | 0 | 1 | 338 s | 155k |

Fully right means every required cell is right and no other cell was written wrongly. The key for `seoul-park` leaves out the timetable inside its plan page, and no run has filled it as a person would. Two runs of All 3 wrote the whole schedule into its first time cell.

- With all switches, fully right runs go from 2 to 12 of 25 on Haiku and from 2 to 16 of 25 on Qwen4.
- F1 and F4b each repair particular cells: the long answers that went on top of printed instructions, and the check boxes that are form controls. F3's list made two Haiku runs of All save a file they had not saved.
- F4, F5 and F7 alone show no gain that 25 runs can tell from chance. One run without a file costs up to 26 cells, so totals swing.
- With all switches, two Qwen4 runs still saved nothing. One repeated a search for a □ that is not text. The other reached the 900-second limit while it worked on the timetable. A third reached the limit after it had overwritten answers that were right.
- With all switches, Haiku gets the plan cell of `seoul-park` wrong in 5 of 5 runs, more often than v0. It points to the timetable, and the timetable stays almost empty.
- All 3 scores like All on both models, and so does All 2 on Haiku, the only model with a full batch of it. The gaps are within chance (`bench/freeze.mjs`), so the wordings and the repairs show no gain here. They close faults that these runs seldom meet: a write over a printed cell in the first message, a wrong file name, a stuck run without a file.
- One Qwen4 run of All 3 saved nothing. It repeated the same paragraphs about the timetable inside one message for eight minutes, and then the 900 seconds were over. The check for repeated calls doesn't see repetition inside a message.

All 3 is the version for the held-out forms. Its Qwen4 runs and three of its Haiku runs were made at commit `57236d5`. After that commit one file under `agent/` changed, the role rule in `agent/form/roles.mjs`, and no cell of the five development forms changed its role. The other 22 Haiku runs were made at `f8057e0`. After them the path that stops a stuck run changed as well. It starts at the sixth identical call, and none of these runs made more than two in a row. All 2 and earlier versions have other wordings and lack the repairs, so their rows describe earlier agents.

Full tables, by form and by round: `results/switches-haiku.md` and `results/switches-qwen4.md`. The role rules were adjusted on these five forms, so these figures say nothing about a form the agent hasn't seen. The held-out forms below do. On invented tables the rules make mistakes too: `docs/roles.md` lists them with counts.

## Held-out results

Commit `freeze-1` is the agent these runs used. The repairs made afterwards are separate switches, and v0 and All 3 send the same requests as at that commit (`bench/samerequests.mjs`). Eight forms it had never run on, five runs per form, model and version, v0 and All 3 alternating. The two sets stay apart: the keys of set A were written here before the first run, and set B, forms and keys, was gathered separately and opened only after the tag. "Chance" is how often a gap at least this large appears when the version labels are shuffled within each form.

| Set, model | Version | Required cells right | Fully right runs | Labels and instructions changed in the files | Wrong cells written | No file | Median time |
|---|---|---|---|---|---|---|---|
| B, Qwen4 | v0 | 339 of 410 (83%) | 6 of 20 | 2 | 24 | 2 | 349 s |
| B, Qwen4 | All 3 | 360 of 410 (88%) | 1 of 20 | 9 | 44 | 1 | 448 s |
| | chance | 0.712 | 0.058 | 0.025 | 0.203 | 1.000 | |
| B, Haiku | v0 | 376 of 410 (92%) | 5 of 20 | 15 | 26 | 0 | 27 s |
| B, Haiku | All 3 | 381 of 410 (93%) | 0 of 20 | 14 | 33 | 0 | 36 s |
| | chance | 0.672 | 0.037 | 1.000 | 0.502 | 1.000 | |
| A, Qwen4 | v0 | 243 of 250 (97%) | 11 of 20 | 0 | 11 | 0 | 264 s |
| A, Qwen4 | All 3 | 245 of 250 (98%) | 11 of 20 | 0 | 10 | 0 | 197 s |
| | chance | 0.755 | 1.000 | 1.000 | 1.000 | 1.000 | |
| A, Haiku | v0 | 244 of 250 (98%) | 10 of 20 | 0 | 6 | 0 | 23 s |
| A, Haiku | All 3 | 248 of 250 (99%) | 16 of 20 | 0 | 3 | 0 | 25 s |
| | chance | 0.279 | 0.057 | 1.000 | 0.313 | 1.000 | |

- All 3 is ahead on required cells in all four rows, and none of those gaps is larger than chance produces. The large gain on the development forms did not carry over in full.
- On set B, All 3 has fewer fully right runs than v0 on both models.
- The largest loss of right cells comes from switch F1. `uiwang-sns` prints a note that starts with `*` or `※` inside three cells that people fill in. F1 takes the note for a printed instruction and refuses every write there: 100 times in ten runs, at least once in each. For two of the cells its message names a wrong cell, 58 times out of 58. For the third it names none (42 times).
- On `mafra-rules` and `incheon-budget`, All 3 gets most required cells right and also writes into cells that should stay as they are: a second application the brief rules out, an empty row, a closing instruction. v0 did the last two on `incheon-budget` as well, though less often: it wrote into the empty row in 1 of 10 runs against 3, and over the instruction in 1 against 6. On set B, wrong cells outside the required answers go from 9 to 36 on Qwen4 (chance 0.004) and from 20 to 27 on Haiku (0.495). The column "Wrong cells written" also counts required cells with a wrong text.
- `heritage` gains its signature line. `mois-safety` gains cells on both models. One of its cells is a check box in a nested table that no tool of the agent ticks, so no run of it can be fully right.
- All 267 accepted wrong writes have span status `ok`.
- Under All 3 the check "over a printed cell" flags nothing, because the guard refuses exactly what the check would flag. What gets through is what the rule misjudges. On set B the alert marks 8 of 14 wrong Qwen4 runs of v0 and 2 of 19 of All 3.
- Two Qwen4 runs of v0 saved nothing because the 32,768-token window was full. One Qwen4 run of All 3 saved nothing: after a refusal it swapped the same two replacements 28 times, until the time limit.

Every cell that went wrong, with what was written, what the key expects and the trace id, is in `results/held-out-*.md`. The same names with `-refusals`, `-extra-cells`, `-by-cell`, `-signals-*` and `-checks-*` hold the refused writes, the extra cells and the signal tables. `node bench/figures.mjs --check` recomputes the quoted figures in `results/figures.json`.

## Fix 2, after the held-out runs

The held-out runs showed what F1 does to `uiwang-sns`, so from here on sets A and B are development forms. Two repairs were built on All 3 and compared on all thirteen forms, five Haiku runs a form each. In both, a refusal no longer names another cell.

- Fix 2a changes the rule. A printed note no longer blocks a write when it stands in the only cell beside a field name, or when it asks for text and fills the row under its heading. `docs/roles.md` states it in points 13 and 14.
- Fix 2b keeps the rule and lets the model overrule it. The first write is refused, and a second write to the same cell in a later message goes through.

| Measure | All 3 | Fix 2a | Fix 2b |
|---|---|---|---|
| Required cells right | 1025 of 1070 | 1036 of 1070 | 1009 of 1070 |
| Fully right runs | 29 of 65 | 31 of 65 | 27 of 65 |
| Labels and instructions changed in the files | 21 | 18 | 26 |
| Wrong cells written | 61 | 67 | 70 |
| No file | 0 | 0 | 1 |
| Writes refused by F1 | 80 | 44 | 49 |
| The three cells of `uiwang-sns` right | 0 of 15 | 15 of 15 | 14 of 15 |

The order of the measures was set before the runs. The two repairs are within chance of each other on required cells (0.446), so the smaller number of changed labels and instructions decided, and Fix 2a is `fix2`. Its gain is on the one form the fault was found on: 91 to 105 of 110 cells. On the other twelve forms it has 931 right cells and All 3 has 934. Fix 2b let 22 writes through after a refusal: 15 were right answers and 7 went over printed instructions. `results/fix2-choice.md` has every form.

The new rule has a cost. On invented tables written after the rule, refused right writes go from 14 to 5 of 81, and printed cells open to a write from 50 to 57 of 144. Four of the open ones are notes such as `※ 신청서는 두 부 작성` (write two copies), which the listing marks as a hint to be replaced. On `uiwang-sns`, the field names `직업` and `본인 제작 콘텐츠 URL` were open under All 3 and are refused now.

On Qwen4, `fix2` ran on `uiwang-sns` alone, five runs. This is the form the repair was written for, so it isn't a held-out result. Right cells are 106 of 110, against 72 for All 3 and 84 for v0. Of the three cells F1 had refused, 13 of 15 are right. In the other two the answer is written and the printed note still stands above it (`results/uiwang-sns-qwen4.md`).

## Set C: Fix 2 on four new forms

Commit `freeze-2` is the agent of these runs. Set C was gathered and keyed separately and opened only after that tag. Claude Haiku 5.5, five runs per form and version, the three versions rotating.

| Version | Required cells right | Fully right runs | Labels and instructions changed in the files | Wrong cells written | No file | Median time |
|---|---|---|---|---|---|---|
| v0 | 351 of 430 (82%) | 5 of 20 | 6 | 59 | 1 | 33 s |
| All 3 | 376 of 430 (87%) | 6 of 20 | 12 | 55 | 0 | 36 s |
| Fix 2 | 383 of 430 (89%) | 7 of 20 | 10 | 50 | 0 | 37 s |
| chance, v0 and All 3 | 0.229 | 1.000 | 0.277 | 0.859 | 1.000 | |
| chance, v0 and Fix 2 | 0.149 | 0.691 | 0.399 | 0.594 | 1.000 | |
| chance, All 3 and Fix 2 | 0.681 | 1.000 | 0.775 | 0.805 | 1.000 | |

- No gap between two versions is larger than chance produces.
- The fault of F1 came back on a new form. `seosan-friend` prints `*자격증이 있는 경우 사본 첨부` (attach a copy if you hold a licence) in the cell for licences. All 3 has that cell right in 0 of 5 runs, Fix 2 in 4 of 5, v0 in 5 of 5. It is the only cell of set C whose role differs between All 3 and Fix 2, and it makes up 4 of the 7 cells between them. In one run of each, the licence went into the box for the reasons for applying and took that cell with it.
- F1 refused 4 writes under All 3, all to that cell. Under Fix 2 it refused 1, to a printed label.
- Much of v0's distance has another cause. `seosan-friend` asks for the career rows newest first. v0 swaps them in 4 of 5 runs and the other versions in 2 of 5, at 8 cells a run. One v0 run ended without saving, which costs 14 cells. The two make up 30 of the 32 cells between v0 and Fix 2. No switch deals with the order of rows.
- All 3 and Fix 2 change more printed labels and instructions than v0: 12 and 10 against 6. Counting every printed cell, with score boxes and the choice that doesn't apply, it is 15 and 10 against 12. Of the 28 labels and instructions, 24 are two plan headings of `gangjin-startup`. One contains the word for "write" and the other the word for "chosen", which the role rule also reads as a request. It takes both for answer cells, so F1 let 18 of the 24 changes through. The other 6 are v0's, which has no such rule.
- Two forms went down between versions. On `nonsan-foodtruck`, v0 loses no cell in its four saved files, All 3 loses 5 in one run and Fix 2 loses 1. On `gangjin-startup`, Fix 2 has 114 right cells and All 3 has 117.
- `gangjin-startup` is fully right in none of its 15 runs. One choice, whether the applicant has moved to the county, is wrong in every one.
- All 215 accepted wrong writes have span status `ok`.
- Two cells of `naju-farmhouse` have a key stricter than a person would be. The key stands. I chose these readings after the runs. With those answers counted, the totals are 351, 380 and 388, and still within chance (`results/held-out-c-haiku-readings.md`).

Every wrong cell with its trace id is in `results/held-out-c-haiku.md`.

## Wrong writes a trace can mark without a key

A real applicant's form has no answer key. The `form.check.*` attributes are computed from the blank form, the call and the saved file, so a production trace can have them.

| Runs | Writes judged | Wrong writes | marked without a key | only the key shows | Right writes flagged |
|---|---|---|---|---|---|
| v0, three models | 1064 | 292 | 204 | 88 | 7 of 772 |
| v0, Haiku again | 463 | 91 | 60 | 31 | 6 of 372 |
| All switches, Haiku | 468 | 47 | 8 | 39 | 4 of 421 |
| All switches, Qwen4 | 460 | 54 | 9 | 45 | 9 of 406 |
| All 2, Haiku | 455 | 43 | 12 | 31 | 6 of 412 |
| All 3, Haiku | 491 | 54 | 9 | 45 | 10 of 437 |
| All 3, Qwen4 | 370 | 49 | 21 | 28 | 4 of 321 |

The Sentry monitor watches `form.check.alert`: a write over a label or instruction, no file, a file equal to the blank form, or a run that ended on the output limit or the time limit. `sentry/monitor.json` is its definition. Its window is one hour, because Sentry places a span at its start time and a run may take 15 minutes. 

With F1 on, that alert has little left to see: it marks 2 of 52 wrong runs of All 3. A second rule, `form.check.look`, doesn't use the guard's verdict. A run needs a look when it saved no file or hit a limit, when the saved file still holds a printed request, a blank or an unsigned signature line, or when the last text sent to a cell is nowhere in the file. The checks for a printed request and for a signature examine only the cells that the role rule calls answers.

| Runs | Wrong runs marked | Right runs marked | First alert: wrong runs marked | First alert: right runs marked |
|---|---|---|---|---|
| v0, sets A and B, two models | 44 of 48 | 10 of 32 | 13 of 48 | 4 of 32 |
| All 3, sets A and B, two models | 42 of 52 | 4 of 28 | 2 of 52 | 0 of 28 |
| Fix 2a, thirteen forms, Haiku | 22 of 34 | 6 of 31 | 0 of 34 | 0 of 31 |
| v0, set C, Haiku | 14 of 15 | 2 of 5 | 5 of 15 | 1 of 5 |
| All 3, set C, Haiku | 13 of 14 | 2 of 6 | 0 of 14 | 0 of 6 |
| Fix 2, set C, Haiku | 12 of 13 | 3 of 7 | 0 of 13 | 0 of 7 |

The rule was written from the runs in the first two rows, so those figures are fitted. The third row was run afterwards, on the same forms. The last three are on forms the rule had never seen: it marks 39 of 42 wrong runs and also 7 of 18 right ones. The 39 come from which forms were in the set. On three of the four it marks every run, right or wrong, and on `nonsan-foodtruck` it marks only the run that saved no file, 1 wrong run of 4. It also marks a correct fill of each of those three forms, for text that is still there when the form is right: an option nobody ticks, the empty score brackets for the office, the "no" beside a ticked "yes". `results/held-out-c-look-by-cell.md` lists the cells, and `results/held-out-c-haiku-look.md` has both alerts by form. The alert marks a run, not the cell that is wrong. In 22 of the 39, at least one of the cells behind its reason is wrong by the key. In 16, the key accepts every one of those cells and the fault is somewhere else: 9 runs of `seosan-friend`, marked for a printed consent notice, and 7 of `naju-farmhouse`, marked for the examiners' empty score brackets. The last of the 39 saved no file. `results/held-out-c-haiku-look-cells.md` lists them. `sentry/monitor-look.json` is its monitor.

`docs/attributes.md` lists every attribute and says which ones need a key. `docs/roles.md` states the rule that decides which cells are printed and which are to be filled in.

## Forms

Seventeen published forms: five for development, and four each held out as sets A, B and C. The split, the briefs and the keys of the first nine were committed with their hashes in `keys/SEAL.txt` before any run in this repository. Set B was added after the freeze, with its hashes in `keys/SEAL-B.txt`, and set C after `freeze-2`, with `keys/SEAL-C.txt`. Sets A and B were held out for v0 and All 3; for Fix 2 only set C is. `seoul-park` and `smartcity-idea` had been used in an earlier trial, 20 runs of two Gemma 4 models on 2026-12-23 between 05:48 and 07:31 UTC. The first nine keys were sealed after it, at 08:23 UTC the same day. The applicants on all the forms are invented, and nothing was submitted to any office.

| Form | Published by | Use | Required cells |
|---|---|---|---|
| `seoul-park` | Seoul Metropolitan Government | development | 26 |
| `smartcity-idea` | Smart City Association | development | 19 |
| `moleg-law` | Ministry of Government Legislation | development | 10 |
| `youth-region` | Presidential Committee for Decentralization and Balanced Development | development | 15 |
| `farm-story` | Rural Development Administration | development | 12 |
| `guri-policy` | Guri City | held out, set A | 15 |
| `seoul-paperwork` | Seoul Metropolitan Government | held out, set A | 14 |
| `heritage` | Korea Heritage Service | held out, set A | 13 |
| `procurement` | Public Procurement Service | held out, set A | 8 |
| `incheon-budget` | Incheon Metropolitan City | held out, set B | 16 |
| `mafra-rules` | Ministry of Agriculture, Food and Rural Affairs | held out, set B | 15 |
| `mois-safety` | Ministry of the Interior and Safety | held out, set B | 29 |
| `uiwang-sns` | Uiwang City | held out, set B | 22 |
| `gangjin-startup` | Gangjin County | held out, set C | 27 |
| `naju-farmhouse` | Naju City | held out, set C | 24 |
| `nonsan-foodtruck` | Nonsan City | held out, set C | 14 |
| `seosan-friend` | Seosan City | held out, set C | 21 |

The publishers of `smartcity-idea` and `mois-safety` grant no reuse, so those two blank files are downloaded at setup and checked against their hashes. `gangjin-startup` and `nonsan-foodtruck` are downloaded too: a foundation drew up each of them, and the notice page doesn't say whether its licence covers the attachment. `forms/SOURCES.md` lists the source and the terms of each form.

## What the trace holds

`@sentry/pi` sends the agent, model and tool spans. `tracing/form-trace.mjs` adds what each call did to the form:

| Span | Added attributes |
|---|---|
| each write | the cell, its role on the form, the key's verdict, rhwp's `overflow` and `changedPages` notes, the page count after the write, how often the same call was made in a row |
| each write, without a key | whether it went over a printed cell, changed nothing, left a hint, passed a printed limit, or put text beside a check box |
| each run | form, model, version, split, right cells of required cells, wrong cells written, page count, what the closing message claims, how the run stopped |

The verdict is computed in the tracing extension. It goes to Sentry and never to the model. `bench/selftest.mjs` checks the keys: a blank form scores 0 and the reference answers score full.

`docs/signals.md` holds the rules for comparing what a trace shows with what the key says. They were committed before the counted runs, and one change came three minutes after the first of them had started: partial replacements are neither right nor wrong. The tables apply one rule to every run.

## Reported upstream

Three findings about `@sentry/pi` 0.1.0 are filed as issues at `getsentry/sentry-harness-tracing`, each with a reproduction that needs no model. `repro/` holds the scripts.

- [#6](https://github.com/getsentry/sentry-harness-tracing/issues/6): A local model is shown with a 1M context window and a cost instead of the configured values ([full report](repro/reports/1-context-window-and-cost.md))
- [#7](https://github.com/getsentry/sentry-harness-tracing/issues/7): `error.type` is `_OTHER` for every failure a tool or an extension words itself ([full report](repro/reports/2-error-type-other.md))
- [#8](https://github.com/getsentry/sentry-harness-tracing/issues/8): A run that is killed has chat and tool spans but no `invoke_agent` span ([full report](repro/reports/3-killed-run-no-agent-span.md))

## Layout

| Folder | Contents |
|---|---|
| `agent/` | versions of the agent, the switches, the key-free checks, models |
| `forms/`, `briefs/`, `keys/` | blank forms, invented applicants, sealed keys |
| `tracing/` | the pi extension that adds form attributes, a request pacer for hosted endpoints |
| `bench/` | runner, scorer, self-tests, signal tables, comparison of versions, a static page that shows two or three saved runs side by side (`bench/replay.mjs`) |
| `docs/` | attributes, signal rules, role rules, and the built replay page in `docs/replay/` |
| `repro/` | a stand-in model server, a tool that fails and a script, with the three reports on `@sentry/pi` |
| `sentry/` | reads spans and conversations back from Sentry, builds the dashboards |
| `runs/` | saved runs: event log, filled form, every write with its verdict, score |
| `results/` | signal tables, wrong cells, versions side by side, key-free checks |

## Built on

- [rhwp](https://github.com/edwardkim/rhwp) by Edward Kim, MIT: reads, edits and renders HWP and HWPX, and serves the tools the agent calls
- [pi](https://github.com/earendil-works/pi) by Earendil, MIT: the agent harness, and `@sentry/pi`, Sentry's extension for it
- [llama.cpp](https://github.com/ggml-org/llama.cpp), MIT: the local model server
- Gemma 4 by Google and Qwen4 by Alibaba, both Apache-2.0, in GGUF files by Unsloth
- Claude Haiku 5.5 by Anthropic, through its paid API

Added here: the forms set with its briefs and sealed keys, the scorer, the tracing extension, the runner and the comparison of signals with the key.

## License

MIT for the code in this repository. The forms belong to their publishers. `forms/forms.json` lists the source and terms of each. The replay page uses the font [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9 by Kil Hyung-jin under the SIL Open Font License 1.1, with the licence text in `docs/replay/fonts/`.
