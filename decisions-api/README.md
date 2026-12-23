# Can the OpenAI Decisions API cut the cost of code review?

I tested a small piece of code review on 1,900 real comments from a private monorepo. Could a cheap first pass recognize comments worth keeping and send only the hard cases to a more expensive reviewer?

**The most interesting result was a failure to generalize.** A strict policy using OpenAI Decisions got 9 of 9 removal suggestions right on held-out files. I froze that policy and tried it on unseen pull requests. It got 9 of 12 right. Three of the mistakes were section headings the reference reviewers considered useful.

[Full results](RESULTS.md) · [Recompute the tables](analyze.mjs) · [File trial](file.csv) · [PR trial](pr.csv)

## What did the extra API call buy?

In the second study I held out 550 comments from 25 PRs. The reference panel marked **16** safe to remove. I compared the same conservative reviewer with and without a routing step.

| Policy on unseen PRs | Reviewer decisions | Decisions saved | Correct removals | Wrong removals | Recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| Review everything | 550 | 0% | 6 | 1 | 37.5% |
| Local rules + reviewer | 264 | 52.0% | 6 | 0 | 37.5% |
| Cloudflare Clef Flash + reviewer | 142 | 74.2% | 5 | 0 | 31.3% |
| OpenAI Decisions + reviewer | 137 | 75.1% | 6 | 0 | 37.5% |
| OpenAI Decisions, tighter cutoff¹ | 68 | 87.6% | 6 | 0 | 37.5% |

¹ An exploratory threshold with too few correct suggestions in development to qualify. It produced the same six correct suggestions as the 137-review route. Those six came from only three PRs. **Ten removable comments survived.** The router skipped one and the reviewer kept the other nine.

The apparent savings depend on how you review code. The tighter cutoff referred 68 individual comments across **11 of 25 PRs**. That translates to 56% fewer PRs needing comment review if each PR is one batch. Neither figure measures savings on the rest of code review.

I ran the reviewers on every example in shuffled batches and replayed the routing decisions against their recorded answers. Each cloud route adds one classifier request per comment. The percentages estimate the reduction in full reviewer decisions. I didn't measure production bills or end-to-end PR latency.

## What changed between trials?

| Same frozen policy | Held-out files, 360 cases | Held-out PRs, 550 cases |
| --- | ---: | ---: |
| Local rules + reviewer | 15/16 | 14/17 |
| Clef Flash + reviewer | 14/15 | 13/16 |
| Clef Flash strict | 9/10 | 9/12 |
| Decisions strict | 9/9 | 9/12 |

Each cell counts correct removal suggestions over all removal suggestions. The original strict Decisions policy found 9 of 20 removable comments. It made 178 referrals. After scoring, I found that 159 of those referrals could never change the outcome because of an unconditional veto. Moving the veto ahead of the reviewer reduced that workload to 19 decisions with identical outcomes. The transfer trial used the reordered version.

**The reference labels were a bigger problem than I expected.** In the PR study, two independent reference sessions agreed on 948 of 1,000 comments overall. Among the 72 comments that either session wanted to remove, they agreed on just 20. One reviewer prompt suggested 7 removals in the holdout and another suggested 67. The latter found all 16 reference positives and made 51 false suggestions. The prompt and session both changed.

I also tried using Git history to find examples of bad comments. Only 6 of the 417 comments that disappeared or changed were judged safe to delete in isolation. A change in the code can make a previously valuable explanation obsolete. A misleading comment can also point to a bug that needs fixing.

## What I'd use

I'd keep deterministic checks for clear violations and test routing in advisory mode. I wouldn't automatically delete comments based on these results. For new code, when the value of adding a comment is genuinely ambiguous, I leave it out. That is a separate decision from removing an existing explanation.

The target was **95% removal precision**. No strategy established it reliably. Even 6/6 has a one-sided 95% exact lower bound of just 60.7% under independent sampling. Related comments from the same PR make that assumption optimistic. With independent decisions, it takes at least 59/59 to clear a 95% lower bound. A credible follow-up needs independently reviewed examples from more PRs and human judgments on disputed removals.

## How I ran it

- **File trial.** 900 comment blocks from 356 files, split by path into 360 training, 180 validation and 360 test cases. I favored shorter comments and historical edits. Most were still present at the sampled tip.
- **PR trial.** I mined 82 archived PRs and selected 1,000 new targets from 48 PRs. Training used 300 comments from 14 PRs, validation 150 from nine, and testing 550 from 25. I excluded normalized prior targets and detected near-duplicates, enriched for edits and headings, and retained a random slice from the filtered pool. The 111 random holdout cases contained zero removal positives. The sample does not estimate the natural prevalence of redundant comments.
- **Blinding.** Reviewers saw a target block and nearby source, with the historical outcome hidden. Two GPT-6.2 Sol sessions at medium effort labeled each block independently. A third session resolved disagreements. Separate sessions supplied the fallback reviewer decisions. Shared model biases remain possible. These are model judgments without human gold labels.
- **Classifier inputs.** I sent the target, language and nearby code to Cloudflare Clef Flash and OpenAI Decisions with GPT-6 Luna. I asked about information loss, repetition, clear evidence for removal, useful context and ambiguity. A second question set in the file trial emphasized headings and test intent. Clef returned choice probabilities and Decisions returned predicate probabilities. The two studies recorded 5,600 classifier responses in total. Incomplete answers went to review.
- **Selection.** I varied local features, fitted scores, thresholds and reviewer prompts. The PR study added 416 earlier training examples after excluding validation and test file paths. The last search evaluated 1,600 configurations with overlapping decisions. None achieved 95% precision on both development splits with even three correct recommendations in training and two in validation. The preferred low-call policy also required 40% recall in both. Policies were locked before requesting holdout predictions.

## Reproduce the numbers

Run from the repository root with Node.js 20 or newer. No API keys or dependencies are required.

```sh
node decisions-api/analyze.mjs
node decisions-api/analyze.mjs --check
```

The script recalculates the tables in [RESULTS.md](RESULTS.md). Use `--write` to regenerate them. The release supports reanalysis of recorded decisions. The private source, PR identities, commit IDs, actual comments, model transcripts and raw API payloads are excluded. You can't independently relabel the examples or refit the classifiers from this export.

### Reading the CSVs

Rows are shuffled. A group is a randomly relabeled file path or PR within its own dataset. Each group belongs to a single split. The first nine fields contain the split, group, two initial votes, resolved reference, fallback reviewers A and B, and flags for changed originals and random sampling. The latter two flags and reviewer B only apply to the PR study.

| Code | Meaning |
| --- | --- |
| K | Keep or investigate. The whole block can't safely be deleted on this evidence. |
| D | Recommend removing the whole block. |
| R / F | Refer to reviewer A / B and use that recorded vote. |
| V | A veto makes the final decision keep regardless of the review. |
| - | Not applicable or no held-out decision. |

The remaining columns are policy actions. `cf` means Clef Flash and `oa` means OpenAI Decisions. A `2` marks the second question set. `route` skips likely keeps, `both` also allows direct removals, and `strict` adds a veto. `direct` thresholds two classifier answers at a mean of 65%. `prior` denotes policies transferred from the earlier trial. `low_support` marks diagnostic thresholds with very small development counts. `balanced` optimizes removal F1. Several policies made the same decisions. They don't count as independent evidence.
