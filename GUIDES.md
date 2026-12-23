# Guide key and provenance

The comparison used a single instruction file per treatment. Only the contents of the indicated file were supplied as the extra guide. Setup, scripts, delegation, companion skills and full plugin execution were excluded. Several guides were used outside their primary use case, particularly the review checklist in coding assignments.

## Upstream files

These links point to the revisions recorded in the experiment. I downloaded each of the five raw files again while preparing this release. All five SHA-256 digests matched the original treatment records.

| CSV key | File at tested revision | SHA-256 of supplied instructions |
| --- | --- | --- |
| pocock | [Matt Pocock TDD](https://github.com/mattpocock/skills/blob/665a2d04a818b88e57e5f535f958794134857c25/skills/engineering/tdd/SKILL.md) | `b180fc844c93498d5b159496f6b6a8c70c91fcf758119b3a1d3137d67c3c55de` |
| pstack | [pstack TDD](https://github.com/cursor/plugins/blob/c0458dfddcfdf623f4dbba4d9a9421946462367f/pstack/skills/tdd/SKILL.md) | `eeb868e2dfebee528d730a67d7b17498fac4bb85dec2e38bc5c5176aca4d5d2f` |
| superpowers | [Superpowers test-driven development](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md) | `64b03fce4aee5a97a93160cea8111f3ba13a17b7c001db4bd5836d67fd10705d` |
| addy | [Addy Osmani test-driven development](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/test-driven-development/SKILL.md) | `e091e4569a448c03bce50e2eef565f10c04a24d58392b454ae625804132f2ac0` |
| gstack | [gstack pre-landing review checklist](https://github.com/garrytan/gstack/blob/a38060858a0e31d9151afeac2c00bbb890904cd0/review/checklist.md) | `4ccf67e9a78d7ad3af792b6908a9424483e85ee6e48a015b729207c65d18f200` |

## Controls and local candidates

The following descriptions summarize the local prompts. The full local instruction files are private. The build, design, gstack and plain digests agreed across the two primary experiments.

| CSV key | Instruction focus |
| --- | --- |
| plain | Common assignment only, with no additional guide |
| short | Trace the caller, preserve a working example, test independent clients and measure repeated work |
| build | Work through a failing example, minimal repair and refactor. Verify the downstream effect and a healthy neighbor |
| design | Compare two designs, identify who owns shared decisions and check an additional caller |
| correct | Diagnose the observed failure and protect the unaffected behavior |
| eval | Turn user-visible behavior into checks that distinguish good and faulty implementations |
| review | Look for material consequences of a change at its call sites |
| adversarial | Challenge assumptions and seek counterexamples |
| prove | Verify a claim with executable or visual evidence |
| premerge | Check the reviewed version, available verification and open evidence gaps |

Only plain, build and design participated in every input combination of the repair study. The gstack checklist participated at the two endpoints. The other third-party guides appear in the fault-detection study only. See [the tables](RESULTS.md) for the exact comparisons.
