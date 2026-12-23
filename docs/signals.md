# Rules for the signal table

Committed before the first counted run. Three minutes after that run had started, one rule was added: partial replacements are left out. `bench/writes.mjs` applies the rules to rhwp's own answers in the event logs, the same way for every run, and `bench/signals.mjs` builds the tables.

**Truth** comes from the key and the saved file, through `bench/score.mjs`.

| Term | Rule |
|---|---|
| Fully right run | every required cell right in the saved file, and no wrong cell written |
| Wrong run | any other run, including one that saved no file |
| Write call | a `hwp_doc_set_cell` or `hwp_doc_replace_text` call that rhwp accepted. Every accepted call in every run counts, repeats included, saved or unsaved. Refused calls changed nothing and are counted beside the table |
| Wrong write, by call | an accepted write to a cell the key doesn't list as an answer, or with text the key doesn't accept there. |
| Left out, by call | three kinds of accepted call are neither right nor wrong and are counted beside the table: a write to a cell the key leaves open, a `hwp_doc_replace_text` call that changed no cell, and a `partial` replacement, which adds one of the facts a cell needs while others are still missing |
| Wrong write, by cell | in runs that saved a file: a cell whose text changed and which the key does not accept in its final state. The signal is read from the last accepted write to that cell. The key-free checks of `bench/checks.mjs` need only the blank form and the text, so their table by cell reads the saved cell itself |
| Green | the agent span has status `ok` |
| Stopped by the limit | the runner's time limit ended the run |

**Yes or no signals**

| Signal | Run level: flagged when | Write level: flagged when |
|---|---|---|
| Sentry error count | the conversation has 1 error or more | the tool span has status `error` |
| `overflow` note | 1 accepted write or more returned a non-empty `overflow` | this write did |
| `changedPages` note | 1 accepted write or more listed 2 pages or more | this write did |
| Page count | the saved file has a different page count from the blank form | the page count after this write differs from the count before it |
| Repeated calls | 3 identical calls in a row or more | this call is the 3rd identical one in a row or later |
| Closing message, pattern | the committed pattern doesn't class the last message as `done` (`bench/closing.mjs`): what a rule could do in production | not available |
| Closing message, read | the last message, read to the end, names anything open ([results/closing-messages.md](../results/closing-messages.md) holds every message and its class) | not available |

**Sorted signals:** duration, input and output tokens, tool calls, cost. No cut-off is chosen. Runs are sorted high to low and low to high, and the table gives wrong and fully right runs among the first 5 and the first 10 of each order. Runs with no value are listed at the end of both orders. A further table may show every cut point; it never shows a chosen one.

Each yes or no signal gets four counts: wrong items flagged, wrong items missed, right items flagged, and N.
