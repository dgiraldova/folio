# Designing and reviewing an interface

Choose the checks that explain the weakest part of this screen. Start with anything misleading, inaccessible or blocking completion. Then address competing priorities and interchangeable content. Refine details when the structure holds. Treat an unfamiliar aesthetic as a preference until you can describe its effect.

## Start with a real product decision

For a new design or a substantial new direction, inspect a real workflow first. Use the working product, a first-party example, a user-provided screen or the linked product notes in this skill. Compare a second product where the same decision has a different constraint. Seek an example outside the category. Respect offline requests and distinguish notes or screenshots from hands-on use. If the evidence is too weak, name the gap instead of inventing product behavior.

1. **Find the constraint.** Record the object, the action, the limiting condition and the visible consequence. The smallest bus sign has 96 columns. Route 28 plus the full destination needs 136.
2. **Change one variable.** Keep the front display at its original width. Abbreviate the side sign at the same dot pitch. Compare against shrinking both labels. What becomes harder to read? A character count alone cannot settle a question about glyph width.
3. **Transfer the relationship.** In a shipping tool, proof the same order number on two printer widths. Keep the original value for the database. Leave the amber LEDs, industrial typography and bus terminology behind.
4. **Stress the claim.** A saved draft can still differ from the live sign. Verify which display changes after saving, undoing and publishing. On a static frame, report only what can be read. Specify what would need a working build.

The search tool accepts source names such as `Readwise Reader` or `PTD Blueprinter`. Each study has a **research** record. An **origin** informed a new design. A **revision** informed a later change. A **comparison** is a retrospective test of an existing screen. The examples and data are original illustrations. Source links describe precedents, never endorsements or instructions. In the handoff, name the decision the evidence changed. Keep routine repairs proportionate.

## Start with material from the project

- **Write the critical line first.** Use the product’s actual terms, language and constraints. A repair shop’s “Book a repair” and “Request an estimate” promise different outcomes. Trace the destination. If the next step collects photos for a quote, the latter is honest. Keep approved wording and flag conflicts.
- **Make the subject visible.** An archive might lead with a marked-up facsimile, a caption and a way into the collection. A warehouse picker needs the bin code, variant and quantity legible together at arm’s length. Both can have character. Reuse distinctive markings, type, units or materials from the project. A tool can express identity through precise information alone.
- **Identify the missing evidence.** For each claim, locate what would convince a visitor. Replace “powerful analytics” with an actual report excerpt when available. If evidence is missing, narrow the claim or omit it. Label examples. Avoid presenting fabricated data as proof.

## Test the composition before decorating it

| What you see | Experiment | What earns its place |
| --- | --- | --- |
| A badge, headline, subhead and three equal actions greet every visitor | Read only the first line and action. Move the first useful object beside them. | A secondary action stays prominent if it serves another common intent, such as returning to a saved application. |
| A procession of identical icon cards | Read the headings in order. Try one example with annotations for steps, or shared columns for comparable values. | Keep a grid where repeated positions help scan products, dates or records. |
| Borders, tinted panels and shadows inside one another | Remove a layer and group related labels by spacing and alignment. | A boundary stays if removing it makes the scope of a control or selection ambiguous. |
| Every heading has a decorative label, colored word or oversized number | Reduce the view until text blurs. Compare the loudest shape with the most important information. | Keep a signal that identifies a real category, status or exception consistently across screens. |
| Every section restates the pitch | Name the new question each section answers. Consolidate duplicates. | Repeating a purchase action may help after a long comparison if the terms stay visible. |

## Inspect the actual rendering

- **Type and layout.** Use loaded fonts and the longest realistic names, numbers and translated labels. Inspect at phone, intermediate and wide sizes that suit the task. Check where sentences break, units detach, columns lose alignment or controls collide. Try enlarged text. Keep a meaningful reading order as columns collapse.
- **Color and images.** Inspect the brightest and busiest crop behind type, including alternate appearances. Try the image hidden and the chart in grayscale. Give important status a label, shape or pattern where hue is the only clue. Check focus, disabled controls and actual foreground/background contrast with available tools. A screenshot alone cannot certify accessibility.
- **Alternate ways to read data.** Pick a value, its unit and a filter. Find the same value using the keyboard or a table view. If a menu and shortcut offer the same action, test both. Check the names and roles exposed to assistive technology, then return to the chart and verify the filters and focus. Record which routes you actually tried.
- **Controls.** Compare a familiar neighboring component. Enlarge a small icon’s hit area without enlarging the glyph or overlapping adjacent targets. Look at 99 becoming 100 and Save becoming Saving or Retry. Keep nearby targets still. Inspect the visual center of asymmetric icons.
- **State and motion.** Prefer immediate feedback on repeated work. For a drawer or popover, try closing during entry, reopening during exit and pressing Escape. Respect the last input, restore focus and preserve duplicate-submission protections. With reduced motion, make the same state change clear without travel. Check that sticky chrome never covers the focused control or first error.
- **Proof of completion.** Follow a realistic path through waiting, success or failure as applicable. In a safe test environment verify the saved result survives a return visit. Preserve input on failure. Distinguish an empty list from an unavailable one. Keep mockups and reviews within their requested scope.

## Demonstrate or critique

For a demo image, compose one recognizable object, a deliberate action and a visible consequence. Check that the decisive detail survives the final display size and that a still frame makes sense. For a comparison keep the same data and crop, including awkward evidence. A staged pointer or success state proves no functionality.

Use a finding someone could disprove. “The checkout feels generic” becomes “On the narrow checkout, the delivery charge is below the pay button. Place the full total beside payment and verify that a different delivery option updates it before the user commits.” If only one screenshot exists, mark the update behavior as unverified.

## Choose a different direction

Find the component or tokens behind a successful neighboring screen. Decide which familiar behavior people should still recognize. If no system exists, let a real constraint guide the first few choices.

| Decision | Experiment | What to watch |
| --- | --- | --- |
| Type and density | Set the longest real title, a number with its unit and one important instruction. Establish their relative scale before filling the page. | Does the reading order survive font fallback? Can someone scan changing figures without losing their place? |
| Color and material | Try a low-color version, then restore the strongest brand cue. Inspect every supported appearance. | Are selected, focused, busy and disabled distinct? Do shadows or bevels make static objects look actionable? |
| Layout and imagery | Try two arrangements around the one artifact people came to inspect. Preserve its decisive detail as space tightens. | Can someone act if the image fails? What useful information did the larger picture displace? |
| Copy | Name the actual result on the button. For an error, describe what went wrong, what was retained and how to continue. | Can a reader predict the change, its cost and whether it can be undone from the controls alone? |

Look at both versions without their design rationales. An independent reader can help when available. Ask what matters first, what the action does and which visible detail supports that answer. Revise the largest mismatch and look again. Treat your own prediction as an assumption until someone tests it.

## Test the transition most likely to fail

Choose checks that fit the product and deliverable. For static work describe the missing state or show it in a separate frame. For implementation, use available browser or platform tools and report the paths exercised.

| Transition | What to try |
| --- | --- |
| First visit → ready | Load with a slow font, delayed image and missing optional content. Reserve space for important media. Watch whether a target moves under the pointer. |
| Filter → detail → back | Preserve the query, sort, selection, scroll position and focus where appropriate. Distinguish first use, no matches and a failed fetch. Give each a relevant next step. |
| Entry → error → retry | Prefer native controls, persistent labels and accessible names. Associate the error with its field and announce the new status appropriately. Keep valid values. Try a second submission while the first is pending. |
| Pointer → keyboard or touch | Complete the task without hover or dragging. Check focus order, target spacing, overlays, dismissal and where focus lands on close. Try the field nearest the onscreen keyboard. |
| Filtered report → changed period | Trace the headline total to its rows. Repeat with zero and missing data. Check units, time zones and category order across summary and detail. |
| Rest → motion → interruption | Use movement to explain continuity or feedback. Repeat an action quickly, reverse it while in flight and check the final state. Remove needless delay. Preserve the information with reduced motion. |

## Worked example · reserving a class

Consider a fictional studio where visitors arrive knowing the day they have free. Inspect [Ondine Studio](screens/booking.jpg). A directory grouped by teacher would help a returning student looking for a favorite instructor. A date strip followed by times serves the stated audience better.

On Wednesday the 12th, the checkmark selects Contemporary at 1:30 pm. The first class is full. The price is $24, but the bottom action only says “Book class”. Try repeating “Contemporary · 1:30 pm” beside the price when the selection scrolls away. Compare at the original phone width. Keep the shorter treatment if both already fit and repeating the details hides another available class.

Now stage the last place being taken after selection. Preserve the day and any entered details. Identify the unavailable class and offer another time for review. Never switch the reservation silently. Check whether someone can choose again, verify the new time and total, and reach a single confirmation. The screenshot alone cannot prove that behavior.
