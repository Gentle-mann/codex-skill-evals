# Do coding skills help Codex?

I wanted to know which instructions to give Codex when working on a real app. I replayed changes from one multilingual media and learning monorepo, gave fresh agents different instructions, and checked what their patches and tests actually did.

**No guide consistently beat plain Codex across these tasks.** The most useful result for my own workflow was how often an agent fixed the reported problem while breaking a behavior I had assumed was obvious.

[Results](RESULTS.md) · [Methods and data dictionary](METHODS.md) · [Skill sources](GUIDES.md) · [Try this on your repo](REPLICATION.md)

## Can the Decisions API reduce code review work?

[Read the separate study of 1,900 code comments](decisions-api/README.md). I compared OpenAI Decisions, Cloudflare Clef Flash and local rules. One policy got 9 of 9 removal suggestions right on held-out files, then 9 of 12 on unseen pull requests. The study includes anonymized votes and a script to reproduce the tables.

## What happened when I changed the inputs?

In the main repair experiment, agents started with a bug report, source and a local fixture. Some also received nearby code, a runnable example that showed expected and actual behavior, or both. The grader used separate hidden checks.

| Inputs | Plain Codex | Three-guide average¹ | Fully correct across those three guides |
| --- | ---: | ---: | ---: |
| Starting ticket | 84.0% | 88.1% | 6/18 |
| Nearby code | 84.9% | 85.3% | 6/18 |
| Runnable diagnostic | 89.1% | 90.5% | 6/18 |
| Both | **95.4%** | **93.6%** | 6/18 |

¹ Plain Codex, a build guide and a design guide. Two attempts per task and condition, with three tasks weighted equally. The 72 runs here plus 12 gstack checklist runs at the two endpoints make **84 repair assignments**. Each plain Codex cell contains six attempts.

The 84.0% to 95.4% change measures the mean share of checks passed. **The fraction of completely successful repairs stayed flat.** The reading task was easy enough for everyone to pass. The two harder tasks still had failures in every primary submission.

Across the balanced comparison, adding the diagnostic improved the mean by **5.4 percentage points**. Remove the vocabulary task and that drops to **1.3 points**. The diagnostic also gave agents more information about the desired behavior. This experiment cannot isolate the value of running code from the value of a clearer example.

### The detail that changed how I write tickets

A desktop implementation treated only the exact Japanese language code as eligible. The shared UI already supported regional variants. Agents given the desktop excerpt often copied that restriction into the shared UI.

In a follow-up with 36 fresh runs, every agent already had context and a diagnostic. I varied one additional compatibility rule and example.

| What changed | Queue, all requirements | Vocabulary, all requirements |
| --- | ---: | ---: |
| Original instructions | 0/6 | 0/6 |
| State the extra rule and example | 6/6 | 3/6 |
| Also make the example executable | 6/6 | 6/6 |

Both clarified groups got the named behavior right every time. Three written-only vocabulary repairs failed a different requirement. These follow-ups targeted failures we had already observed. They need testing on new tasks.

## Did the agents write tests that caught regressions?

A **separate experiment** asked agents to fix a playback timer or a settings retry problem and write regression tests. Every one of the 48 patches passed its primary checks. We then introduced six faults per submission, one at a time, to see what the new tests would catch.

| Instructions given to Codex | Faults caught | Rate |
| --- | ---: | ---: |
| Plain Codex | 32/36 | 88.9% |
| gstack review checklist | 31/36 | 86.1% |
| pstack TDD | 18/24 | 75.0% |
| Matt Pocock TDD | 18/24 | 75.0% |
| Superpowers TDD | 19/24 | 79.2% |
| Addy Osmani TDD | 18/24 | 75.0% |
| Short reminder | 20/24 | 83.3% |
| Local build guide | 22/24 | 91.7% |
| Local design guide | 22/24 | 91.7% |
| Local correction guide | 18/24 | 75.0% |
| Local evaluation guide | 21/24 | 87.5% |

Two local guides edged ahead. Both leads disappear if you omit the weakest plain timer run. The gap between plain and gstack was **one fault**. Each treatment used selected instructions in isolation. Full plugins, their tooling and multi-step workflows were outside the comparison.

## What about review and maintainability?

- On historical review packets, plain Codex and the gstack checklist each matched **23/38** reference opportunities. The same 19 targets appeared twice. Other findings could also be valid.
- Six fresh agents extended earlier timer implementations. All six passed 22 existing and 12 new checks. This task gave us no basis for choosing a more maintainable approach.
- All 12 simulated PR evidence handoffs passed. These agents had recordings and explicit instructions. This says little about whether they would gather proof unprompted.

## Reproduce the numbers

With Node.js 20 or newer, run the following from the repository root. No packages or API keys are required.

```sh
node analyze.mjs
node analyze.mjs --check
```

The first command prints the tables. The second validates the dataset and compares the computed report with [RESULTS.md](RESULTS.md). Use `node analyze.mjs --write` to regenerate it.

The six [CSV files](data/) contain **210 anonymized assignments** across the reported experiments. These are repeated attempts on a small set of tasks. The dozens of checks within a task often test the same underlying behavior. Treat differences as descriptive.

The release supports reanalysis of the recorded scores. The original application source, agent workspaces, conversations, recordings and private grading fixtures are excluded. Readers cannot independently regrade the original patches from this release. [The replication guide](REPLICATION.md) describes how to run a similar study on another codebase.

## What I now put in a repair ticket

1. A short way to reproduce the user's problem and the expected outcome.
2. An example of something that works today and must keep working.
3. A note about which platform owns the rule when neighboring code behaves differently.
4. A request to run the example before and after editing, then test a different case.

I use skill instructions selectively. These experiments say little about other models, greenfield work, or larger architectural changes.
