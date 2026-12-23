# Running a comparable study on another codebase

Start with one question. For example, does giving an agent a runnable example help it preserve a neighboring feature when fixing a regression?

## 1. Build a historical task

- Pick a bug with a reproducible pre-fix revision, an observed failure and a later repair. Verify the timeline. A review comment alone cannot establish that a bug reached users.
- Export only the files and fixtures needed at the earlier revision. Remove future Git history, local account data, secrets, the answer patch and later tests from the agent's view.
- Write a short ticket from the user's perspective. Record every detail you add to the historical request.
- Run the exact same grader on both revisions. Record any case where the historical fix still fails. Treat that as a reason to inspect your assumptions.
- Reserve other incidents for validation after you change a guide. Keep related tasks from one incident in the same split.

## 2. Freeze controls before assigning agents

Write down the task, guide revisions, model and effort, time budget, allowed tools, starting files, grader, planned repeats and stopping rule. Keep the same budget across arms. Predeclare what improvement would justify adopting a guide.

A practical first comparison gives every agent the same ticket and examples. Cross two factors, one guide versus no guide and runnable example versus written example. Keep expected outputs identical. This improves on the primary trial here, where the diagnostic added information as well as execution.

Shuffle within the task and repeat. Start a new agent and isolated directory for every assignment. Hide the reference patch, other results and the comparison key. Agents can see their instructions. Mask human or model graders to treatment labels. Keep a log of interruptions, failed setup, tool usage and elapsed time.

## 3. Make a passing patch earn its score

Here is a synthetic task for a queue shared by multiple clients. It illustrates how to separate a visible example from a hidden check.

| Probe | Setup | Expected observation |
| --- | --- | --- |
| Visible failure | An upload receives no matching receipt | Keep the item for retry |
| Visible compatibility example | Client A is blocked, client B can still send | B delivers normally |
| Hidden transfer | Two clients hit different cooldowns, a third stays healthy | Each client recovers on its own schedule |
| Hidden retention | A successful upload is retried after a delay | No duplicate delivery |

For the agent's own tests, first confirm they pass on a healthy implementation. Introduce one behavioral defect at a time. Use an independent witness to confirm the defect actually executes. Count a detection only if the suite rejects the faulty variant for the relevant reason. Re-run against a different healthy implementation to catch overfitting.

For review, score each historical concern against a specific mechanism, consequence and compatible location. Use two independent graders and retain disagreements. Audit unmatched findings before calling any false positives.

For maintenance, ask a fresh agent to extend the submitted code without access to the original conversation. Preserve the first grader. Measure regressions, new behavior, time, tools and substantial rewrites separately. Include a second change that exercises a different caller.

## 4. Report what changed

Report results per task, the fraction of perfect patches, regressions in existing behavior, and failure examples. Average within task before averaging across tasks. Repeat the analysis after dropping each task in turn. If one task changes the conclusion, say so. Reserve stronger claims for a larger set of independent tasks.

When an entire task passes, keep the original score. Label any harder follow-up exploratory and validate it on fresh tasks. A ceiling can teach you something about the grader.
