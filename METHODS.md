# How the comparisons worked

This release covers the held-out guide comparison, its timer handoffs, the context and diagnostic experiment, and a targeted follow-up. Earlier pilots helped select the guides and tasks. The export omits those pilots and auxiliary analyses. The 210 rows represent scored assignments, including additional agents on the same problems.

## Study design

The source was the local Git history and archived reviews of one application with shared web, desktop and mobile code. We selected incidents that could be replayed offline. We reconstructed tickets and added requirements in some tasks. The source included review concerns and later fixes. A historical concern may have been resolved before merge.

We excluded earlier target PRs when selecting new tasks. The repair study excluded the 34 PR numbers on the prior target lists. Modules can recur across revisions. We cannot establish what examples a model encountered in training.

Each participant received its own working directory, a fresh conversation, common task instructions and its assigned inputs. We shuffled assignments within blocks. Isolation relied on instructions on a shared machine. Agents could see their own instructions. The coordinator knew the allocations. The review graders saw anonymized submissions without the allocation key. Coding scores came from executable checks. The same model family supplied participants and judging agents.

The study used Codex. The early sessions inherited the host configuration and the exact model build and effort cannot be reconstructed for every run. The queue and vocabulary primary assignments had been dispatched when the participant setting changed. The reading task and all 36 follow-up runs used one explicitly selected Codex configuration at medium effort. Participant settings were constant across conditions within each primary repair task. Task and model differences are confounded across tasks.

Local fixtures used controlled time, synthetic data and simulated services. The code under test came from historical modules or focused projections of them. Full native apps, live backends and deployed builds were outside the experiment. None of the results is a claim about current production behavior.

## A. Selected guides on held-out history

The study used 12 historical PRs across the following activities. An incident could contribute to more than one activity. Agent counts are independent of the number of source PRs. A brief control was added before coding outcomes were assessed. Extra repeats were added later. Small differences in navigation instructions and scheduling remain.

### Implementation and fault detection

[48 coding assignments](data/faults.csv). Each agent implemented a change and wrote regression tests. Plain Codex and the gstack checklist each had three attempts per task. The other nine groups had two attempts per task. We tested two tasks.

- **Timer** — avoid requiring a second play gesture after a suspended timer expires. Checks included replacement, multiple players, listeners and bounded work.
- **Settings** — let the caller recover from cached settings failure while preserving server deadlines and independent clients. Checks exercised a simulated fetch client and clock.

We ran submitted tests on the participant's own solution and checked behavior separately. For each solution we introduced six interface-preserving faults one at a time. Independent witness checks confirmed changed behavior. An early runner mishandled a rejected promise. The recorded comparison used separate Node test processes. A healthy implementation is the baseline. The headline score counts how often the submitted tests rejected a faulty variant of their own solution.

| Fault column | Timer | Settings |
| --- | --- | --- |
| probe1 | Pause a fresh play again | Keep local retry backoff |
| probe2 | Pause an already paused player | Lose a protected server deadline |
| probe3 | Carry a timer across player replacement | Discard good cached data |
| probe4 | Miss a restoration event | Reject overlapping retries |
| probe5 | Ignore cancellation | Accept a stale result after credentials change |
| probe6 | Share state between active players | Return empty data while an unrelated client is busy |

Each probe is 1 for detected and 0 for missed. The columns refer to the same six behaviors within a task across runs. Detection rate is their sum divided by six times the run count. The separate columns `passed` and `checks` measure the implementation's behavior on the main grader. A suite can reject a fault because it depends too closely on implementation details. A secondary replay on a shared solution reproduced the original results for 46 of 48 suites. Two suites depended on a particular caller name.

### Review, evidence and handoffs

- [24 reviews](data/reviews.csv). Four groups each reviewed three packets twice. Each packet covered three PRs and allowed up to eight findings. Two graders per packet matched findings one to one against selected archived concerns using mechanism, consequence and location. The graders agreed on the matches. The 6 playback, 7 reading and 6 backend targets appear twice per group. Unmatched observations could be legitimate findings. This is reference recall with a fixed reporting budget.
- [12 evidence assignments](data/evidence.csv). Three groups handled two simulated PR scenarios twice. Agents received the same saved browser recording for a scenario, traces, replay utilities and simulated CI. The flags represent the clip, decode receipt, source verification, links, contact sheet and final assessment. All six must pass. This tests prompted verification of existing evidence.
- [6 handoffs](data/handoffs.csv). An unguided successor received one of the six plain or gstack timer submissions and its tests. The new requirement distinguished the time of a play gesture from the later playback event while preserving older callers. Each row links to the original assignment via `parent`. The grade separates prior behavior from new checks. One additional edit gives limited evidence about long-term maintainability.

## B. Inputs to a repair task

[84 repair assignments](data/repairs.csv). The three primary guides were plain, build and design. Within each task and repeat, each guide received all four input combinations. Two additional gstack checklist assignments used the endpoints only. That gives 14 assignments per repeat, two repeats per task and three tasks.

| Task | Hidden checks | Example of the challenge |
| --- | ---: | --- |
| queue | 13 | Retain unconfirmed listening uploads while handling an unsupported endpoint. Do not block another client. |
| vocab | 16 | Reject an incomplete upload, respect consent changes, and preserve shared language support. |
| reader | 14 | Preserve a saved reading position through early media events while allowing an intentional rewind. |

- `base` supplied the symptom, constraints, source, fixture and common request to fix, test and hand off.
- `context` also supplied selected excerpts from nearby code. Some described a different platform.
- `feedback` also supplied a local diagnostic with expected and actual behavior and a request to run it before and after editing.
- `both` included the excerpts and diagnostic.

The exact diagnostic examples were excluded from hidden scoring. All 42 diagnostic recipients ran it on the original. Forty recorded the exact final source digest. A timeout and a later edit explain the two gaps. Both final implementations were independently graded. The vocabulary positive control moved to a later revision before assignments because the earlier fix contained duplicate exports. The grader used the observed all-or-nothing behavior.

For each repair, `passed + regressions + unfixed = checks`. Regressions are previously working checks that broke. Unfixed cases already failed before the repair. Average the fraction passed within each task, then average the three task means equally. The primary adoption criterion required a gain on every task without lost protected behavior. The reading task reached a ceiling, making a strict win impossible there.

For the balanced 72 runs, the diagnostic effect is the average of two differences, feedback minus base and both minus context. The context effect uses context minus base and both minus feedback. The leave-one-task-out analysis repeats this calculation on each pair of tasks. The gstack endpoint cells are excluded. These estimates describe this set of tasks. No significance tests assume independent checks.

## C. Clarifying an implicit rule

[36 new assignments](data/clarifications.csv). We selected two failure mechanisms after seeing the primary results. All conditions had the original context and diagnostic. Three guides, two repeats, two tasks and three conditions were run with the same participant setting. Earlier primary attempts were excluded from these controls.

- `matched` repeated the original packet with fresh agents.
- `written` added a rule and a concrete example. Cooldowns belong to a client, and shared language eligibility must retain regional variants.
- `runnable` supplied the same clarification and made that additional example executable.

The flags record success on the named target, a new variation, and the full set of original checks plus the extra example and variation. Variations included a third client with staggered cooldowns and a longer recording with a regional language code. One agent left no written handoff after an interruption. Its code and tests remained available and were independently scored. All 36 rows were retained.

## Data boundaries

Assignment IDs are study labels. The CSVs contain only labels, counts and binary indicators. They omit free text, account details, application code, private links and recordings. See [the guide key](GUIDES.md) for treatment identities. The script checks the exported rows and regenerates descriptive tables. Verification of the original graders or raw submissions would require access to the private study materials.
