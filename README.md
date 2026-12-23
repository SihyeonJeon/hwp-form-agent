# hwp-form-agent

An agent that fills in Korean public application forms, with every tool call traced in Sentry and every cell of the result checked by code.

Korean ministries and cities publish their application forms as `.hwp` and `.hwpx` files: grids of merged cells where labels, printed hints, choices and answer boxes sit side by side. The agent gets a blank form and a short brief about an invented applicant. It has to return the same form, filled in.

An answer key for each form was written and sealed before the first run in this repository. It names each cell that needs an answer, the facts that answer must hold, and the printed cells that must stay as they are. So for every green trace there is a second reading: which cells are right.

## Run it

On a fresh Linux box with git and Docker (8 vCPU, 16 GB of memory for the small model, 32 GB for the larger ones):

```bash
bash bench/box.sh run gemma-4-E4B-it moleg-law
```

It builds the image, downloads the one form that may not be redistributed, downloads the model, starts the model server, runs the agent once and prints the score. The run is saved under `runs/`. Models are listed in `agent/models.json`, forms in `forms/forms.json`.

Score the saved runs again, without a model:

```bash
bash bench/box.sh rescore
```

To send traces, set `SENTRY_DSN`, `SENTRY_ENVIRONMENT` and `SENTRY_ORG` first. Without a DSN nothing is sent and the run is the same.

## v0

v0 is the first working setup, kept unchanged as the baseline.

| Part | Setting |
|---|---|
| Harness | pi 1.11.0, built-in tools off, thinking off |
| Tools | seven tools of rhwp 0.9.1 over MCP: `hwp_open`, `hwp_doc_text`, `hwp_doc_tables`, `hwp_doc_set_cell`, `hwp_doc_replace_text`, `hwp_doc_save`, `hwp_close` |
| Tool left out | `hwp_set_checkbox` was hidden from the model. Three required cells of `farm-story` are form-control check boxes, which v0 has no tool to tick |
| Task | one Korean sentence: fill in this form completely from `brief.md` and save it as `filled` |
| Local models | llama.cpp b13642 on CPU, context 32,768, output limit 8,192, temperature 1.0, top-p 0.95, top-k 64 |
| Limit | 900 seconds a run |

The whole setup is in `agent/versions/v0.json`.

## Forms

Nine published forms, five for development and four held out. The split, the briefs and the keys were committed with their hashes in `keys/SEAL.txt` before any run in this repository. `seoul-park` and `smartcity-idea` had been used in an earlier trial. Their applicants are invented, and nothing was submitted to any office.

| Form | Published by | Use | Required cells |
|---|---|---|---|
| `seoul-park` | Seoul Metropolitan Government | development | 26 |
| `smartcity-idea` | Smart City Association | development | 19 |
| `moleg-law` | Ministry of Government Legislation | development | 10 |
| `youth-region` | Presidential Committee for Decentralization and Balanced Development | development | 15 |
| `farm-story` | Rural Development Administration | development | 12 |
| `guri-policy` | Guri City | held out | 15 |
| `seoul-paperwork` | Seoul Metropolitan Government | held out | 14 |
| `heritage` | Korea Heritage Service | held out | 13 |
| `procurement` | Public Procurement Service | held out | 8 |

`smartcity-idea` is under all rights reserved, so the blank file is downloaded at setup and checked against its hash.

## What the trace holds

`@sentry/pi` sends the agent, model and tool spans. `tracing/form-trace.mjs` adds what each call did to the form:

| Span | Added attributes |
|---|---|
| each write | the cell, its role on the form, the key's verdict, rhwp's `overflow` and `changedPages` notes, the page count after the write, how often the same call was made in a row |
| each run | form, model, version, split, right cells of required cells, wrong cells written, page count, what the closing message claims, how the run stopped |

The verdict is computed in the tracing extension. It goes to Sentry and never to the model. `bench/selftest.mjs` checks the keys: a blank form scores 0 and the reference answers score full.

`docs/signals.md` holds the rules for comparing what a trace shows with what the key says. They were committed before the counted runs.

## Layout

| Folder | Contents |
|---|---|
| `agent/` | versions of the agent, models |
| `forms/`, `briefs/`, `keys/` | blank forms, invented applicants, sealed keys |
| `tracing/` | the pi extension that adds form attributes, a request pacer for hosted endpoints |
| `bench/` | runner, scorer, self-test, signal table |
| `sentry/` | reads spans and conversations back from Sentry |
| `runs/` | saved runs: event log, filled form, every write with its verdict, score |

## Built on

- [rhwp](https://github.com/edwardkim/rhwp) by Edward Kim, MIT: reads, edits and renders HWP and HWPX, and serves the tools the agent calls
- [pi](https://github.com/earendil-works/pi) by Earendil, MIT: the agent harness, and `@sentry/pi`, Sentry's extension for it
- [llama.cpp](https://github.com/ggml-org/llama.cpp), MIT: the local model server
- Gemma 4 by Google and Qwen4 by Alibaba, both Apache-2.0, in GGUF files by Unsloth

Added here: the forms set with its briefs and sealed keys, the scorer, the tracing extension, the runner and the comparison of signals with the key.

## License

MIT for the code in this repository. The forms belong to their publishers. `forms/forms.json` lists the source and terms of each.
