# Folio

A free UI design skill for coding agents. Give it a screen, a brief or a codebase. Folio helps you decide what to show first, try different layouts and catch the generic details that make unrelated products look alike.

[Install](#install) · [Browse 15 studies](#the-studies) · [Read the skill](skills/folio/SKILL.md) · [Design sources](reading-list.md) · [MIT License](LICENSE)

<p>
  <img src="skills/folio/references/screens/landing.jpg" width="73%" alt="Rookpress workshop page pairing a linocut print with session availability and the price to reserve a seat">
  <img src="skills/folio/references/screens/checkout.jpg" width="23.5%" alt="Briar and Bell checkout showing where a gift message exceeds the limit">
</p>

A print studio can show what a student will make. A florist can show exactly which four characters will not fit on a gift card. Both screens put the deciding detail where the visitor needs it. They look different because the material is different.

## Install

In **Codex**, send this [installer](https://github.com/openai/skills#installation) prompt, then open a new session.

```text
$skill-installer install https://github.com/dgiraldova/folio/tree/main/skills/folio
```

Or use the [Skills CLI](https://github.com/vercel-labs/skills) from your project and select a supported agent.

```sh
npx skills add dgiraldova/folio --skill folio
```

For a manual install, [download the latest skill ZIP](https://github.com/dgiraldova/folio/releases/latest/download/folio.zip) and extract its `folio/` folder to your agent's skills directory. In a Codex project, the result should be `.agents/skills/folio/SKILL.md`, with `LICENSE`, `agents/`, `references/` and `scripts/` beside it. Keep any customized copy separate.

The instructions and images need no build step or API key. The optional search and review scripts use only Node.js 22+ built-ins. They run locally. Your agent's own service and data settings still apply.

## Try it

| Goal | Example prompt |
| --- | --- |
| Explore | Use $folio to design two directions for our workshop calendar. Use the same classes and prices. Show both at phone size. Mockups only. |
| Improve | Use $folio to simplify this expense report. Preserve our design system. Make it possible to trace the selected month's total to its transactions. |
| Review | Use $folio to review the checkout screenshot. What might a shopper misunderstand before paying? Rank the issues and suggest a test for each. Leave the files alone. |
| Build | Use $folio to build a searchable order list with our existing components. Check returning from a detail view, no matches and a failed load. |

Use your agent's invocation syntax if it differs from Codex. Supply the actual screen, constraints and approved copy when you have them. A brief can be a few sentences and your own screenshots.

## The studies

Each fictional example pairs an original image with [a design decision and a way to test it](skills/folio/references/library.mjs). Use the relationship in your product's own visual language.

| Web | What to inspect |
| --- | --- |
| [Parallax](skills/folio/references/screens/availability.jpg) | Preview three available lenses at a nearby branch while preserving every other filter. |
| [Pedalfinch](skills/folio/references/screens/pricing.jpg) | Compare one bike ride with a day pass, including the unlock fee. |
| [Rookpress](skills/folio/references/screens/landing.jpg) | Show the result of a workshop next to available dates. |
| [Sprigbook](skills/folio/references/screens/ledger.jpg) | Reconcile a monthly chart with transactions. |
| [Hohlraum](skills/folio/references/screens/records.jpg) | Keep prices and formats easy to compare under varied artwork. |
| [Faltwerk](skills/folio/references/screens/exhibition.jpg) | Carry a poster's identity into a readable event timetable. |

| Mobile | What to inspect |
| --- | --- |
| [Willow Fen](skills/folio/references/screens/fieldlog.jpg) | Reassure a birder that every sighting is saved and show which upload needs a retry. |
| [Briar & Bell](skills/folio/references/screens/checkout.jpg) | Keep valid entries intact while correcting a message. |
| [Ondine Studio](skills/folio/references/screens/booking.jpg) | Distinguish selected, available and full classes. |
| [Montella](skills/folio/references/screens/ticket.jpg) | Keep each train time with the right station. |
| [Hillfold](skills/folio/references/screens/trail.jpg) | Link a route illustration to the elevation profile. |
| [Splitlane](skills/folio/references/screens/interval.jpg) | Pair the active interval with what comes next. |
| [Alder Press](skills/folio/references/screens/folioReader.jpg) | Preserve a reader's place through an interruption. |
| [Evenfall](skills/folio/references/screens/nightfall.jpg) | Show which day an overnight schedule ends. |
| [Hourmark](skills/folio/references/screens/timeUse.jpg) | Read daily values against a weekly breakdown. |

## A review you can reproduce

Open [the bike fare comparison](skills/folio/references/screens/pricing.jpg). At 75 minutes the single fare is $1 + 75 × $0.15 = $12.25. The day pass costs $10. The action names the selected pass.

Try **59, 60 and 61 minutes**. The single fare moves from $9.85 to $10.00 to $10.15. At the tie the savings message should disappear. After the crossover, check that the interface respects the rider's selection. The screenshot shows one state. Those transitions need a working prototype to test.

## Local tools

Run these commands from a checkout of this repository. Replace `path/to/ui` with a file or directory you intend to inspect.

```sh
node skills/folio/scripts/find.mjs "compare pricing" --web --limit 1
node skills/folio/scripts/find.mjs "checkout error" --mobile --json
node skills/folio/scripts/find.mjs "no results" --web
node skills/folio/scripts/find.mjs "offline sync" --mobile
node skills/folio/scripts/find.mjs --all
node skills/folio/scripts/review.mjs path/to/ui
node --test tests/*.test.mjs
```

Search reports missing terms on partial results. The read-only scanner points to source lines and suggests manual checks for vague promises, audience claims, label and focus issues, click targets and transitions. Some wording checks rely on English. Inspect the rendered screen before acting on a flag. Folio cannot determine who made a design or certify accessibility.

See the [craft guide](skills/folio/references/craft.md) for practical checks and a worked example. The [source notes](reading-list.md) explain how ten design projects informed Folio's approach.

## License

The [MIT License](LICENSE) covers Folio and its original studies. See the [usage notes](USAGE.md) for the scope. The other design skills are credited in the source notes and are optional.
