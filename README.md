# Folio

**A free UI design skill for coding agents.** Find real interfaces by task, see how they handle a decision, and use that evidence to design or review your own screen.

[Install](#install) · [Browse real products](products.md) · [Study gallery](studies.md) · [References and credits](skills/folio/references/credits.md) · [MIT license](LICENSE)

<p>
  <a href="studies.md#headway"><img src="skills/folio/references/screens/destination.jpg" width="73%" alt="Headway showing Victoria Park on a bus front sign and an abbreviated version on the narrower side sign"></a>
  <a href="studies.md#hillfold"><img src="skills/folio/references/screens/trail.jpg" width="23.5%" alt="Hillfold marking Juniper Pass on a contour map and on an elevation profile"></a>
</p>

*Two original Folio studies.* [Headway](studies.md#headway) asks how much of a destination fits on a bus sign. [Hillfold](studies.md#hillfold) asks how a hiker can find the same pass on a map and a chart. Select either image to see the research behind it.

## Install

With the [Skills CLI](https://github.com/vercel-labs/skills), run this in your project and select the agent you use.

```sh
npx skills add dgiraldova/folio --skill folio
```

**Using Codex?** Send this to the [skill installer](https://github.com/openai/skills#installation), then open a new session.

```text
$skill-installer install https://github.com/dgiraldova/folio/tree/main/skills/folio
```

**Manual install.** [Download folio.zip](https://github.com/dgiraldova/folio/releases/latest/download/folio.zip) and extract the whole `folio/` folder into your agent’s skills directory. In a Codex project the entry point is `.agents/skills/folio/SKILL.md`.

The skill works without a build step or a Folio API key. The optional local tools use Node.js 22 or newer. Opening external product pages requires internet access.

## Try it

> Use $folio to review our booking screen. Find two real products that show when a reservation ends. Link the examples, tell me which approach fits our customers, and flag one thing we should test. Leave the app unchanged.

Give the agent a screenshot, a brief or access to the relevant code. State the constraints that should survive the redesign. Use your agent’s own invocation syntax if it differs from Codex.

| Goal | Prompt |
| --- | --- |
| Research | Use $folio to compare how two mobile apps handle offline use. Cite the original sources and separate documented behavior from what you could test. |
| Review | Use $folio to check whether I can find the same figure on a chart and in its table. [Try the example with real data](reading-list.md#can-you-find-the-same-value-two-ways). |
| Mock up | Use $folio to sketch two phone layouts for the same workshop calendar. Keep the classes and prices identical. Mockups only. |
| Improve | Use $folio to make the selected month’s total traceable to its transactions. Keep our design system. |
| Build | Use $folio to build an order list with our existing components. Check a failed load, an empty search and returning from an order. |

## How a reference changes a design

A timer asks how many minutes you want. A person heading into a meeting may know only when they have to leave.

[Pinbus](https://pinbus.com/pasajes-de-bus/bogota-medellin) shows departures, durations and arrivals together. Apply that idea to the timer. At 9:41, show **30 min → 10:11** and **45 min → 10:26** in the list of options. Someone with a 10:15 meeting can choose without trying each setting.

[See how we used product evidence](reading-list.md) · [Read the skill](skills/folio/SKILL.md) · [Open the review guide](skills/folio/references/craft.md)

## References and credits

[Uizze](https://uizze.com/) inspired Folio’s search by task. [Impeccable](https://impeccable.style/docs/), [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) and [Anthropic’s Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) helped shape the design checks. The full credits link to each author’s guidance and explain what we took from it.

| Collection | What you’ll find |
| --- | --- |
| [Design skills](skills/folio/references/credits.md#design-skills) | The original skills, guides and a practical check for each approach. |
| [Early website references](skills/folio/references/credits.md#early-website-references) | The 34 pages behind Folio’s first collection, grouped by design question. |
| [Real products](products.md) | Searchable observations from product sites, official guides and store listings. Each entry links to the original. |
| [Discovery guide](skills/folio/references/discovery.md) | Places to find more examples of flows, typography, motion and editorial design. |

## The studies

[Browse the illustrated studies](studies.md) to see the original exercises, their sources and a test for each screen. The notes distinguish research that informed the first sketch, evidence that led to a revision and comparisons made after the fact. The product directory contains links and written observations. All images in the public skill are Folio’s own fictional studies.

## Local tools

Run these from a repository checkout. From an installed skill folder, omit `skills/folio/`. Replace `path/to/ui` with your file or directory.

```sh
node skills/folio/scripts/find.mjs --real "departures"
node skills/folio/scripts/find.mjs --real "offline" --mobile --json
node skills/folio/scripts/find.mjs --real "timeline" --desktop
node skills/folio/scripts/find.mjs --real "keyboard chart"
node skills/folio/scripts/find.mjs --real "dicionário regional" --web
node skills/folio/scripts/find.mjs "bike fare" --web
node skills/folio/scripts/review.mjs path/to/ui
```

`--real` searches product records and requires every search term. Without it, the command searches illustrated studies and identifies missing terms on partial matches. Add `--all` to see all matches. Both tools run locally.

The reviewer points to potential issues in source code. Verify them on the rendered screen. A clean scan cannot establish who made a design or certify accessibility.

## License

Folio’s instructions, code and original studies are available under the [MIT license](LICENSE). [Usage notes](USAGE.md) explain the scope. Linked projects retain their own terms.
