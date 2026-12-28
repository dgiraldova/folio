# How Folio uses references

[Design skills and credits](skills/folio/references/credits.md#design-skills) · [Early websites](skills/folio/references/credits.md#early-website-references) · [Discovery guide](skills/folio/references/discovery.md) · [Design checks](skills/folio/references/craft.md)

[Uizze](https://uizze.com/) was the starting point. When you find an interface you like, identify the constraint that shaped it. Then ask whether that same constraint exists in your project.

## A timer, a bus and a library loan

Suppose it’s 9:41 and you need to leave by 10:15. A list of durations asks you to convert minutes to clock times yourself. Four products suggested changes to different parts of that experience.

| Reference | What we observed | What changed in the design |
| --- | --- | --- |
| [Pinbus · Bogotá to Medellín](https://pinbus.com/pasajes-de-bus/bogota-medellin) | A result gives departure, duration and arrival together. | Show the finish time beside every duration. The 30-minute option ends at 10:11 and the 45-minute option ends at 10:26. |
| [Transit · Nearby departures](https://help.transitapp.com/article/93-how-to-use-transit) | Each line keeps its direction and next departure in the same row. | Put each app’s availability during focus beside its name. A separate count would hide the exception. |
| [Libby · Loan confirmation](https://help.libbyapp.com/en-us/6289.htm) | Readers can adjust the loan period on the confirmation screen. | Leave the selected duration visible and editable before the person starts. |
| [Actual Budget · Custom reports](https://actualbudget.org/docs/reports/custom-reports/) | A report can show a period total or break it down over time. | Keep today’s total beside the entries that explain it, then show daily values for the week. |

One test catches a subtle failure. Start a three-hour session at 9:41 PM. The end time should say **12:41 AM tomorrow**. A static frame can show that label. Only a running timer can tell you whether the deadline survives an interruption.

## From product research to a design

**Headway began with a constraint.** An [award listing](https://websitedesignawards.com/site/klim-type-foundry) led to [Klim’s Söhne specimen](https://klim.co.nz/fonts/soehne/) and its connection to transit lettering. [PTD Blueprinter](https://www.publictransitdata.net/en/ptd-blueprinter/) provided the multi-display editing example. The [Hanover HELEN manual, page 6](https://mb-web.co.uk/themanual.pdf#page=6) defines sign size in dots. [Page 12](https://mb-web.co.uk/themanual.pdf#page=12) shows how edits move between signs. The [Headway study](skills/folio/references/screens/destination.jpg) uses original dot lettering at one scale across two widths. Only the shorter sign needs an abbreviation.

**Alder Press changed after research.** [Readwise Reader](https://docs.readwise.io/reader/docs/faqs) distinguishes reading progress from the last place someone scrolled. In the [revised study](skills/folio/references/screens/folioReader.jpg), the bookmark now identifies the next unread sentence. Change text size and reopen the article to see whether the same words stay marked.

**Pedalfinch needed a fair comparison.** The terms at [Capital Bikeshare](https://capitalbikeshare.com/pricing) and [Citi Bike](https://citibikenyc.com/pricing) show why the number of rides and the duration of each ride matter separately. In the [fictional fare comparison](skills/folio/references/screens/pricing.jpg), the day pass covers the entire 75 minutes. The single ride costs $1 plus $0.15 per minute. Try 59, 60 and 61 minutes. At exactly 60 both options cost $10, so a savings claim would be misleading.

## When the advice disagrees

A critique might flag a repeated grid. The [Impeccable guide](https://impeccable.style/docs/) helps diagnose competing details, while [Vercel’s guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) give you observable checks. Keep repeated columns if they let someone compare prices. Remove one and try the same comparison again before deciding.

The [full credits](skills/folio/references/credits.md) cover the [original article](https://medium.com/coding-nexus/10-skills-that-kill-ai-slop-and-make-your-ui-designs-look-professional-6108f69d72bb), the design skills we consulted and our first set of public websites. They travel with the installed skill.
