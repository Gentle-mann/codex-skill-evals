# Recomputed results

[Study and field guide](README.md) · [Calculation](analyze.mjs)

Reviews count referrals that can affect a decision. Add the last column for original referrals before moving vetoes. Saved compares these review counts with reviewing every comment. Groups are file paths in the first study and PRs in the second. The lower bound is a one-sided 95% lower limit under independence. A dash means no proposals.

## Held-out files

The reference reviewers agreed on 886/900 overall. Both recommended removal in 35/49 cases where either did.

The holdout has 360 comments across 141 groups. The reference marks 20 removable.

| Policy | Reviews | Saved | Groups reviewed | Right / proposed | Precision | Recall | Lower bound | Groups with proposals | Vetoes moved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| full_reviewer | 360 | 0.0% | 141 | 14/16 | 87.5% | 70.0% | 65.6% | 12 | 0 |
| current_lint | 0 | 100.0% | 0 | 0/0 | — | 0.0% | — | 0 | 0 |
| previous_local_rules | 0 | 100.0% | 0 | 13/67 | 19.4% | 65.0% | 11.9% | 39 | 0 |
| cf_direct | 0 | 100.0% | 0 | 2/9 | 22.2% | 10.0% | 4.1% | 9 | 0 |
| oa_direct | 15 | 95.8% | 14 | 5/9 | 55.6% | 25.0% | 25.1% | 9 | 0 |
| local_route | 109 | 69.7% | 69 | 13/14 | 92.9% | 65.0% | 70.3% | 11 | 0 |
| local_both | 102 | 71.7% | 68 | 15/16 | 93.8% | 75.0% | 73.6% | 12 | 0 |
| cf_route | 68 | 81.1% | 45 | 12/13 | 92.3% | 60.0% | 68.4% | 10 | 0 |
| cf_both | 61 | 83.1% | 43 | 14/15 | 93.3% | 70.0% | 72.1% | 11 | 0 |
| cf_strict | 10 | 97.2% | 9 | 9/10 | 90.0% | 45.0% | 60.6% | 7 | 51 |
| cf2_route | 124 | 65.6% | 76 | 13/14 | 92.9% | 65.0% | 70.3% | 11 | 0 |
| cf2_both | 117 | 67.5% | 75 | 15/16 | 93.8% | 75.0% | 73.6% | 12 | 0 |
| cf2_strict | 4 | 98.9% | 4 | 8/9 | 88.9% | 40.0% | 57.1% | 7 | 113 |
| oa_route | 185 | 48.6% | 101 | 14/16 | 87.5% | 70.0% | 65.6% | 12 | 0 |
| oa_both | 178 | 50.6% | 100 | 16/18 | 88.9% | 80.0% | 69.0% | 13 | 0 |
| oa_strict | 19 | 94.7% | 18 | 9/9 | 100.0% | 45.0% | 71.7% | 7 | 159 |
| oa2_route | 72 | 80.0% | 52 | 12/13 | 92.3% | 60.0% | 68.4% | 10 | 0 |
| oa2_both | 69 | 80.8% | 52 | 13/14 | 92.9% | 65.0% | 70.3% | 11 | 0 |

## Held-out pull requests

The reference reviewers agreed on 948/1000 overall. Both recommended removal in 20/72 cases where either did.

The holdout has 550 comments across 25 groups. The reference marks 16 removable.

| Policy | Reviews | Saved | Groups reviewed | Right / proposed | Precision | Recall | Lower bound | Groups with proposals | Vetoes moved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| prior_local_both | 175 | 68.2% | 19 | 14/17 | 82.4% | 87.5% | 60.4% | 5 | 0 |
| prior_cf_both | 123 | 77.6% | 15 | 13/16 | 81.3% | 81.3% | 58.3% | 5 | 0 |
| prior_cf_strict | 13 | 97.6% | 6 | 9/12 | 75.0% | 56.3% | 47.3% | 4 | 0 |
| prior_oa_strict | 14 | 97.5% | 8 | 9/12 | 75.0% | 56.3% | 47.3% | 5 | 0 |
| second_reviewer | 550 | 0.0% | 25 | 16/67 | 23.9% | 100.0% | 15.6% | 13 | 0 |
| current_lint | 0 | 100.0% | 0 | 0/0 | — | 0.0% | — | 0 | 0 |
| full_reviewer | 550 | 0.0% | 25 | 6/7 | 85.7% | 37.5% | 47.9% | 4 | 0 |
| prior_heading_rule | 0 | 100.0% | 0 | 10/13 | 76.9% | 62.5% | 50.5% | 4 | 0 |
| earlier_local_rules | 0 | 100.0% | 0 | 13/81 | 16.0% | 81.3% | 9.8% | 13 | 0 |
| cf_direct | 0 | 100.0% | 0 | 1/5 | 20.0% | 6.3% | 1.0% | 2 | 0 |
| oa_direct | 11 | 98.0% | 7 | 4/12 | 33.3% | 25.0% | 12.3% | 7 | 0 |
| local_low_support | 49 | 91.1% | 11 | 4/4 | 100.0% | 25.0% | 47.3% | 3 | 0 |
| local_route | 264 | 52.0% | 22 | 6/6 | 100.0% | 37.5% | 60.7% | 3 | 0 |
| local_balanced | 49 | 91.1% | 11 | 12/22 | 54.5% | 75.0% | 35.3% | 7 | 0 |
| cf_low_support | 42 | 92.4% | 9 | 4/4 | 100.0% | 25.0% | 47.3% | 3 | 0 |
| cf_route | 142 | 74.2% | 18 | 5/5 | 100.0% | 31.3% | 54.9% | 2 | 0 |
| cf_balanced | 41 | 92.5% | 9 | 11/20 | 55.0% | 68.8% | 34.7% | 5 | 0 |
| oa_low_support | 68 | 87.6% | 11 | 6/6 | 100.0% | 37.5% | 60.7% | 3 | 0 |
| oa_route | 137 | 75.1% | 18 | 6/6 | 100.0% | 37.5% | 60.7% | 3 | 0 |
| oa_balanced | 68 | 87.6% | 11 | 6/6 | 100.0% | 37.5% | 60.7% | 3 | 0 |

Of 417 original comments later changed or removed, 6 were judged removable in isolation. The random test slice contained 0 removable comments out of 111.
