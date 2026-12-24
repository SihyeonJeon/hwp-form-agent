# The `form.*` attributes on the spans

`tracing/form-trace.mjs` sets them. Each has one of three kinds.

- **Key-free**: computed from the blank form, the call and the saved file. A production trace of a real applicant's form can have it.
- **Key-based**: needs the answer key of a test form. It says whether an answer is right.
- **Run label**: says which run this is.

## On every write (`execute_tool` spans)

| Attribute | Kind | Meaning |
|---|---|---|
| `form.check.printed_over` | key-free | the call changed a cell that the blank form prints as a label or an instruction |
| `form.check.no_match` | key-free | a replacement found its text nowhere |
| `form.check.no_change` | key-free | no cell holds a different text after the call |
| `form.check.hint_left` | key-free | the cell was written and its printed hint is still there |
| `form.check.over_limit` | key-free | the text is longer than the limit printed in the cell |
| `form.check.beside_box` | key-free | text went into a cell whose answer is a check-box control |
| `form.check.many_cells` | key-free | one replacement changed more than 3 cells |
| `form.check.flags` | key-free | the checks above that fired, or `none` |
| `form.check.role` | key-free | what the cell is, read from the blank form: `label`, `instruction`, `answer`, `gap`, `unsure` |
| `form.write.cell`, `form.write.cells`, `form.write.chars` | key-free | the cell as table, row, column; how many cells a replacement changed; length of the text |
| `form.write.replaced`, `form.write.changed` | key-free | the text that was there; whether it differs from the new one |
| `form.write.overflow`, `form.write.changed_pages` | key-free | rhwp's own notes on the call |
| `form.write.pages`, `form.write.pages_added`, `form.write.pages_over_blank` | key-free | page count after the call, and against the call before and the blank form |
| `form.replace.count` | key-free | rhwp's count of replacements |
| `form.write.times` | key-free | how many times this cell has been written in this run, this write included |
| `form.guard.overruled`, `form.guard.cell` | key-free | with switch O: the agent's guard had refused this cell, the model read that and wrote to it again |
| `form.write.verdict` | key-based | `right`, `partial`, or what is wrong: `label_overwritten`, `wrong_content`, `hint_left` and others |
| `form.write.role`, `form.write.field`, `form.write.limit`, `form.write.replaced_kind` | key-based | what the key says the cell is, which answer belongs there, its limit, what kind of text was replaced |

**The limit of 3 cells.** A replacement applies to the whole document. A form asks for the same fact on up to three of its papers: the application, the plan or pledge, and the consent. One replacement can fill all three rightly. Past three cells it's more likely that the searched text also stands inside answers it wasn't meant for. The limit is a general rule. It was written here before the check was run on any saved run, and it isn't adjusted afterwards.

## On every tool call

| Attribute | Kind | Meaning |
|---|---|---|
| `form.call.outcome`, `form.call.refusal` | key-free | `ok` or `refused`, and the reason |
| `form.call.refused_by` | key-free | `rhwp`, or `agent_check` when one of the agent's switches refused the call |
| `form.guard.refused`, `form.guard.cell`, `form.guard.refusals_on_cell` | key-free | the agent's guard for printed cells refused the write; the cell it was aimed at; how many times that cell has been refused in this run |
| `form.sofar.calls`, `form.sofar.guard_refusals`, `form.sofar.guard_refusals_one_cell`, `form.sofar.writes_one_cell` | key-free | the run's totals up to this call. A killed run can end without an `invoke_agent` span. Its last tool span then still has these |
| `form.call.repeat` | key-free | how many times in a row the same call was made |

## On every run (`invoke_agent` spans)

| Attribute | Kind | Meaning |
|---|---|---|
| `form.check.alert`, `form.check.alert_reason` | key-free | `yes` when a write went over a label or instruction, no file was saved, the file equals the blank form, or the run ended on the output limit or the time limit. The time limit was added after the `all` runs. The Sentry monitor (`sentry/monitor.json`) watches this |
| `form.check.look`, `form.check.look_reason` | key-free | `yes` when the run needs a look by the rule below, and why: `no_file`, `output_limit`, `time_limit`, `hint_left`, `sign_empty`, `text_missing` |
| `form.check.text_missing` | key-free | cells whose last text, as the agent sent it, is nowhere in the saved file |
| `form.guard.refusals`, `form.guard.refusals_one_cell`, `form.guard.overruled_writes`, `form.writes.one_cell` | key-free | writes the guard refused; the most refusals on one cell; writes let through after a refusal; the most accepted writes to one cell |
| `form.check.printed_over_writes`, `form.check.flagged_writes` | key-free | writes over printed cells; writes with any check fired |
| `form.check.no_file`, `form.check.same_as_blank`, `form.check.output_limit`, `form.check.time_limit` | key-free | the other four parts of the alert |
| `form.check.printed_cells`, `form.check.hints_left`, `form.check.signs_empty` | key-free | in the saved file: printed cells changed, hints still there, signature lines without a name |
| `form.check.asked_again` | key-free | points the final check (F3) handed back to the agent |
| `form.check.saved_by_agent` | key-free | `yes` when F7 stopped the run with no file saved and wrote the document out itself, from the model's own accepted calls |
| `form.stop`, `form.saved`, `form.closing`, `form.compactions` | key-free | how the run ended, whether a file exists, what the closing message claims, how often pi compacted the context |
| `form.calls`, `form.refused`, `form.repeated_calls`, `form.longest_repeat`, `form.writes`, `form.writes.overflow` | key-free | counts |
| `form.pages`, `form.pages.blank`, `form.pages_over_blank` | key-free | page counts of the saved file and the blank form |
| `form.score.*`, `form.outcome`, `form.writes.not_right`, `form.required` | key-based | right cells, wrong cells by kind, the result |
| `form.id`, `form.split`, `form.run`, `form.batch`, `form.repeat`, `form.file_type`, `form.serving` | run label | |
| `form.model`, `form.fix` | run label | the model; the switches that were on, or `none` |
| `form.pace.waited_ms`, `form.pace.day_limit` | key-free | hosted endpoints with a request limit: how long the pacer held requests back, and `yes` when the day's limit ended the run |
| `form.mirror_differs`, `form.score_ms` | run label | health of the tracing itself |

`bench/checks.mjs` compares the key-free checks with the key. Nothing in `agent/` reads a key.

**The rule behind `form.check.look`.** The first alert watches for writes over printed cells. With the guard on, those are refused, so the
alert has nothing left to see, and a write the guard refuses wrongly never shows. The second rule doesn't ask what the guard thought. A run
needs a look when it saved no file or hit a limit, when the saved file still holds a printed request, a blank to fill or an unsigned
signature line, or when the last text the agent sent to a cell is nowhere in the file. The code is `tracing/look.mjs`. The figures on the
160 runs it was written from are in `results/look.md` and are fitted. Two of the reasons, `hint_left` and `sign_empty`, examine only cells
that the role rule of `docs/roles.md` calls answers. The rule doesn't use a refusal, but it depends on the role rule for where it looks.

**Calls that end together.** The attributes of a tool call go on Sentry's current scope, and pi can run the calls of one message at the same
time. When several end together, a span can get the labels of its neighbour. `node bench/readbacks.mjs --logs` counts this for the nine
batches in `sentry/exports/`: no label is off on 8,408 `hwp_doc_set_cell` spans and 2 are on 2,694 replacements. It is common on calls that
return at once: 178 of 359 `form_tick_box` spans, 71 of 465 `hwp_open`, 165 of 960 `hwp_doc_text`, 30 of 744 `hwp_doc_tables`. The span
status, which Sentry's own package sets, agrees with the log on every one. So use `span.status` to count refused calls, and `calls.jsonl` for
the cell of a tick. One accepted write of set C lost its verdict this way: the log has 1,537 accepted writes that the key judges, and the spans have 1,536.

**A run that is killed.** Every run up to and including commit `70fc029` was started with `timeout SECONDS pi …`, and so was batch `gq`.
At the time limit that signals pi and then its process group, so pi can get the signal twice. On a second signal pi leaves at once, before
the `invoke_agent` span is sent. The tool spans have gone out by then, so they carry the totals. Runs after that use
`timeout --foreground`, which signals pi once. With a stand-in model that hangs, 48 runs ended by the limit each way: the agent span arrived
from 45 with the old command and from 48 with the new one, the tool spans from 48 both times, and all 96 ended with exit status 124.
The model gets the same requests from v0, `all3` and `fix2` under both commands (`bench/samerequests.mjs`).
