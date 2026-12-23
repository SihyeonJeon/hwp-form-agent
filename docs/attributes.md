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
| `form.write.verdict` | key-based | `right`, `partial`, or what is wrong: `label_overwritten`, `wrong_content`, `hint_left` and others |
| `form.write.role`, `form.write.field`, `form.write.limit`, `form.write.replaced_kind` | key-based | what the key says the cell is, which answer belongs there, its limit, what kind of text was replaced |

**The limit of 3 cells.** A replacement applies to the whole document. A form asks for the same fact on up to three of its papers: the application, the plan or pledge, and the consent. One replacement can fill all three rightly. Past three cells it's more likely that the searched text also stands inside answers it wasn't meant for. The limit is a general rule. It was written here before the check was run on any saved run, and it isn't adjusted afterwards.

## On every tool call

| Attribute | Kind | Meaning |
|---|---|---|
| `form.call.outcome`, `form.call.refusal` | key-free | `ok` or `refused`, and the reason |
| `form.call.refused_by` | key-free | `rhwp`, or `agent_check` when one of the agent's switches refused the call |
| `form.call.repeat` | key-free | how many times in a row the same call was made |

## On every run (`invoke_agent` spans)

| Attribute | Kind | Meaning |
|---|---|---|
| `form.check.alert`, `form.check.alert_reason` | key-free | `yes` when a write went over a label or instruction, no file was saved, the file equals the blank form, or the run ended on the output limit or the time limit. The time limit was added after the `all` runs. The Sentry monitor (`sentry/monitor.json`) watches this |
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
