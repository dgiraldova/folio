# References and credits

[Design skills](#design-skills) · [Early website references](#early-website-references) · [Product research](#product-research)

[Uizze](https://uizze.com/) sparked the idea for Folio. Its search across screens and journeys suggested a useful question. Could an agent look up a task, explain what another product does and carry that idea into a different kind of interface?

Folio pairs an offline index with a [review method](craft.md). The projects below informed that method. They are independent works with their own terms. Using Folio requires no account with these services and no installation of the other skills.

## Design skills

[Algo Insights’ article in Coding Nexus](https://medium.com/coding-nexus/10-skills-that-kill-ai-slop-and-make-your-ui-designs-look-professional-6108f69d72bb) prompted us to look into the ten projects below. Access to the article may vary. We consulted the authors’ own public guides, linked here. The examples in the last column are exercises we wrote for Folio.

| Project | What we learned | A check to try |
| --- | --- | --- |
| [Uizze · Anti UI Slop](https://github.com/uizze/uizze/blob/main/skills/anti-ui-slop/SKILL.md) | Ground the screen in the visitor’s task and the product’s own evidence. | Cover the brand. Can a buyer still find the detail that determines the amount due today? |
| [Impeccable](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md) · [Visual examples](https://impeccable.style/slop/) · [Guide](https://impeccable.style/docs/) | Identify what competes for attention. Verify each clue from source code against the rendered screen. | Remove a promotional panel from checkout. Is any part of the purchase harder to understand? |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) · [Writing](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/references/writing.md) | Use real words and assets to set the composition. Inspect both a thumbnail and the full view. | At phone width, check the longest artist name against the crop of the exhibition poster. |
| [Emil Kowalski · Design Engineering](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) · [Interrupting animations](https://github.com/emilkowalski/skills/blob/main/skills/improve-animations/INTERRUPT.md) | Motion should explain a change and allow the next input. | Close a calendar as it opens, reopen it and press Escape. Repeat with reduced motion. |
| [Vercel · Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) · [Checklist](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md) | Check focus, visible labels and recovery with the keyboard. | Submit an invalid field. Does a sticky header cover the first error or its label? |
| [Anthropic · Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Take the visual direction from the subject. Change the composition when exploring alternatives. | Open a feature story with a photograph, then a document excerpt. Which explains the story sooner? |
| [Hallmark](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md) | Separate critique from implementation and rank findings by consequence. | Look at a café’s first phone screen. Can someone check today’s hours and get directions? |
| [Jakub Krehel · Make Interfaces Feel Better](https://github.com/jakubkrehel/make-interfaces-feel-better/blob/main/skills/make-interfaces-feel-better/SKILL.md) | Check optical alignment, target size and movement during updates. | Increase a play button’s hit area while keeping its icon small. Check for overlap with Stop. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md) | Adapt checks to the task and platform. Give data views other cues besides color. | In grayscale, can someone tell low stock, zero stock and unavailable data apart? |
| [Benji Taylor · Stageshow](https://github.com/benjitaylor/skills/blob/main/stageshow/SKILL.md) | Show the action and the consequence. Label simulated states. | In a still of an editor, can a viewer tell which layer changed color? |

We later added [UX Writing by kinantid](https://github.com/kinantid/skills/blob/main/skills/ux-writing/SKILL.md). Its influence is clearest in status messages. A local draft can be saved while a public page still shows the previous version. Say which of those events actually happened.

[Addy Osmani’s Accessibility skill](https://github.com/addyosmani/web-quality-skills/blob/main/skills/accessibility/SKILL.md) pairs keyboard testing with inspection of the accessibility tree. Compare [Vercel’s focus checks](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md) with [Power BI’s Show Data guide](https://learn.microsoft.com/pt-br/power-bi/explore-reports/desktop-accessibility-consuming-tools). Open a table from the chart menu and again by shortcut. Check the row and column names exposed by each route and where focus returns.

## Early website references

These 34 pages informed Folio’s first collection. They are grouped by what we went there to study. Sites change, and the links open the current pages. The notes describe what to look for, without redistributing screenshots. This list is separate from the searchable product index.

### Composition and identity

| Pages | What to look for |
| --- | --- |
| [Studioilse](https://www.studioilse.com/) · [Pentagram](https://www.pentagram.com/) · [Snøhetta](https://www.snohetta.com/) | Look at the negative space in the work and how the project caption helps you move to the next piece. |
| [Tree.fm](https://tree.fm/) · [How Many Plants](https://howmanyplants.com/) · [Rauno Freiberg](https://rauno.me/) | Notice how a photograph, shelf or illustration can interrupt a title while keeping the lettering readable. |
| [Polestar](https://www.polestar.com/us/) · [Graza](https://www.graza.co/) · [Stripe](https://stripe.com/) | Trace the edge of the main image. Where is there room for a price, a headline or a purchase action? |
| [Orthos Logos](https://orthoslogos.fr/) · [Kinfolk](https://www.kinfolk.com/) · [teenage engineering](https://teenage.engineering/) | Compare products with different proportions. Look for the baseline or caption that holds the sequence together. |

### Product demonstrations and actions

| Pages | What to look for |
| --- | --- |
| [Linear](https://linear.app/) · [Raycast](https://www.raycast.com/) · [Cal.com](https://cal.com/) | Look for a working view, a keyboard shortcut or a scheduling control that explains how the product works. |
| [Kino](https://www.shotwithkino.com/) · [Playdate](https://play.date/) · [Things](https://culturedcode.com/things/) | Decide what a product photograph, device shape or demonstration explains before the first paragraph. |
| [Gumroad](https://gumroad.com/) · [Family](https://family.co/) | Compare a choice between two audiences with a choice between two installation paths. |
| [Linear sign-in](https://linear.app/login) · [Supabase sign-in](https://supabase.com/dashboard/sign-in) · [Resend sign-in](https://resend.com/login) | Compare how sign-in methods are ordered and where someone can recover access. |
| [Linear pricing](https://linear.app/pricing) · [Vercel pricing](https://vercel.com/pricing) | Read across the plans. Can you compare the price, billing unit and action without losing your place? |

### Lists, data and reading

| Pages | What to look for |
| --- | --- |
| [GitHub Trending](https://github.com/trending) · [shadcn/ui Tasks](https://ui.shadcn.com/examples/tasks) · [Maven](https://maven.com/) | Check which fields stay aligned as names and descriptions change length. Find the controls that affect the list. |
| [Our World in Data · Life expectancy](https://ourworldindata.org/grapher/life-expectancy) · [shadcn/ui Dashboard](https://ui.shadcn.com/examples/dashboard) | Follow the time period and series labels from a summary to the chart they explain. |
| [Stripe Docs](https://docs.stripe.com/) · [Wikipedia · Hokusai](https://en.wikipedia.org/wiki/Hokusai) | Look at the separation between the reading column, topic navigation and the first practical step. |
| [NASA](https://www.nasa.gov/) · [Yosemite National Park](https://www.nps.gov/yose/index.htm) | Compare the placement of a lead story with practical information a visitor might need immediately. |

## Product research

The [product index](products.json) links to public sites, first-party instructions and official store listings. Each record includes a task, platform, source type and review date. The [illustrated catalog](library.mjs) records which products informed a design, a revision or a later comparison. For additional places to look, see the [discovery guide](discovery.md).

The [public Folio skill](https://github.com/dgiraldova/folio) and original studies are available under the [MIT license](https://github.com/dgiraldova/folio/blob/main/LICENSE). The linked work belongs to its authors. A link here implies no endorsement.
