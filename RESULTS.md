# Results by assignment type

Generated from 210 rows. Repeats share tasks. Rates across sections measure different outcomes.

## Agent-written tests against injected faults

| Guide | Runs | All behavior checks passed | Timer | Retry | Caught | Rate |
| --- | --- | --- | --- | --- | --- | --- |
| plain | 6 | 6 | 14/18 | 18/18 | 32/36 | 88.9% |
| gstack | 6 | 6 | 14/18 | 17/18 | 31/36 | 86.1% |
| pstack | 4 | 4 | 7/12 | 11/12 | 18/24 | 75.0% |
| pocock | 4 | 4 | 8/12 | 10/12 | 18/24 | 75.0% |
| superpowers | 4 | 4 | 8/12 | 11/12 | 19/24 | 79.2% |
| addy | 4 | 4 | 7/12 | 11/12 | 18/24 | 75.0% |
| short | 4 | 4 | 8/12 | 12/12 | 20/24 | 83.3% |
| build | 4 | 4 | 10/12 | 12/12 | 22/24 | 91.7% |
| design | 4 | 4 | 10/12 | 12/12 | 22/24 | 91.7% |
| correct | 4 | 4 | 6/12 | 12/12 | 18/24 | 75.0% |
| eval | 4 | 4 | 11/12 | 10/12 | 21/24 | 87.5% |

## Mean share of hidden repair checks passed

| Guide | Base | Context | Diagnostic | Both |
| --- | --- | --- | --- | --- |
| plain | 84.0% | 84.9% | 89.1% | 95.4% |
| build | 91.2% | 86.0% | 91.2% | 90.1% |
| design | 89.1% | 84.9% | 91.2% | 95.4% |
| gstack | 87.0% | — | — | 88.9% |
| Balanced three | 88.1% | 85.3% | 90.5% | 93.6% |

## Balanced comparison by task

| Task | Base | Context | Diagnostic | Both |
| --- | --- | --- | --- | --- |
| queue | 87.2% | 92.3% | 92.3% | 92.3% |
| vocab | 77.1% | 63.5% | 79.2% | 88.5% |
| reader | 100.0% | 100.0% | 100.0% | 100.0% |

## Diagnostic effect and sensitivity in percentage points

| Tasks | Diagnostic effect | Context effect | Both vs base |
| --- | --- | --- | --- |
| All three | 5.4 | 0.2 | 5.5 |
| Without queue | 6.8 | -1.0 | 5.7 |
| Without vocab | 1.3 | 1.3 | 2.6 |
| Without reader | 8.1 | 0.2 | 8.3 |

## Balanced comparison including regressions

| Inputs | Runs | Perfect repairs | Runs breaking prior behavior |
| --- | --- | --- | --- |
| base | 18 | 6 | 5 |
| context | 18 | 6 | 11 |
| feedback | 18 | 6 | 6 |
| both | 18 | 6 | 12 |

## Follow-up with the initial context and diagnostic in every condition

| Task | Condition | Runs | Target | New variant | Complete |
| --- | --- | --- | --- | --- | --- |
| queue | matched | 6 | 0 | 0 | 0 |
| queue | written | 6 | 6 | 6 | 6 |
| queue | runnable | 6 | 6 | 6 | 6 |
| vocab | matched | 6 | 0 | 0 | 0 |
| vocab | written | 6 | 6 | 6 | 3 |
| vocab | runnable | 6 | 6 | 6 | 6 |

## Historical review matches

| Guide | Reports | Matched | Targets including repeats | Unmatched |
| --- | --- | --- | --- | --- |
| plain | 6 | 23 | 38 | 25 |
| gstack | 6 | 23 | 38 | 24 |
| review | 6 | 23 | 38 | 23 |
| adversarial | 6 | 22 | 38 | 26 |

## Handoffs to fresh agents

| Original guide | Runs | Old checks | New checks |
| --- | --- | --- | --- |
| plain | 3 | 66/66 | 36/36 |
| gstack | 3 | 66/66 | 36/36 |

## Simulated evidence handoffs

| Guide | Drafts | All criteria met |
| --- | --- | --- |
| plain | 4 | 4 |
| prove | 4 | 4 |
| premerge | 4 | 4 |
