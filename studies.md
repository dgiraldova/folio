# What the product changed

Each image is a fictional, static study. The observations below come from public pages, examples and documentation. The checks describe experiments to run in a working product. No third-party UI assets are bundled.

Use the [design methods](reading-list.md) to challenge a proposed solution. The [skill](skills/folio/SKILL.md) and its offline search include these notes.

[New studies](#new-studies) · [Revised studies](#revised-studies) · [Retrospective comparisons](#retrospective-comparisons)

## New studies

These products informed the design before the first sketch.

### [Headway](skills/folio/references/screens/destination.jpg) · Web

Preview the same route on both physical displays at a shared dot pitch. Keep VICTORIA PARK on the front while editing only the shorter side label.

- [PTD Blueprinter](https://www.publictransitdata.net/en/ptd-blueprinter/) — The editor configures multiple displays with destination-specific layouts and a live preview.
- [Hanover HELEN](https://mb-web.co.uk/themanual.pdf#page=12) — The manual defines sign size in dots and previews the destination on different sign layouts.
- [Klim Type Foundry](https://klim.co.nz/fonts/soehne/) — The Söhne specimen connects type to subway wayfinding and exposes individual glyphs.

Keep a common scale when comparing physical outputs. A shipping label editor could preview one order number across two printer widths. Test actual glyphs and preserve the original where it fits.

**Check** — Try the full label with route 28 on the 96-column sign. It needs 136 columns. VIC PARK uses 92. Confirm that editing or undoing the side label leaves the 144-column front unchanged.

## Revised studies

These sources informed a change to an earlier screen.

### [Sprigbook](skills/folio/references/screens/ledger.jpg) · Web

Select a day on the month chart to explain the bar with its own dated transactions. Keep the daily average, month total and selected subtotal visually distinct.

- [Monarch Reports](https://help.monarch.com/hc/en-us/articles/21846787088916-Using-Reports) — Selecting a bar narrows the transactions below to the selected period.
- [PocketSmith](https://learn.pocketsmith.com/transactions/6a6X8SseDBKmmGjRfHeFaS/transactions-page-graphs-and-charts/6a6X8SseDCwj62zooBiVBg) — The transaction graph pairs period amounts with an average for comparison.

The previous tooltip pointed at a date missing from the list. In any report, including build failures, make the selected bar, filtered rows and subtotal explain the same slice.

**Check** — The June 29 payments of $1,100 and $66.50 should explain $1,166.50. Select a $0 day, then clear the filter. Keep the June total at $13,969.70.

### [Hillfold](skills/folio/references/screens/trail.jpg) · Mobile

Connect the map and profile with the same trailhead and pass markers. The height of Juniper Pass and the total climbing required are different measurements.

- [Washington Trails Association](https://www.wta.org/go-hiking/hikes/lake-22-lake-twenty-two) — The Lake 22 guide separates elevation gain from highest point and includes trailhead directions and map access.
- [Hiking Project](https://www.hikingproject.com/trail/7090182/fernhill-loop-trail) — The loop description relates the starting point and direction of travel to the climbs.

The old mountain postcard gave no starting point. Pair two projections of one trip, such as a race map and elevation profile, with shared landmarks. This is a fictional route.

**Check** — Start and finish at Pine Gate at 1,306 m. Find the 1,680 m pass at 4.0 km and the 4.4 km return. Can you distinguish the 460 m of climbing from the elevation difference?

### [Ondine Studio](skills/folio/references/screens/booking.jpg) · Mobile

Put duration, room and cost in every class row. Repeat the selected session and price at booking so they remain visible when scrolling.

- [Plié](https://www.plie.co.uk/classes/adult-ballet-beginner-improver-2) — The class page puts the time, length and fee near the booking link.
- [Central School of Ballet](https://www.centralschoolofballet.co.uk/dance-classes-courses/adult-dance-classes/) — The studio addresses full classes and asks dancers to check the booking details.

The old footer showed a generic class price. Carry the actual session into the action area so a visitor can confirm a date and time even after scrolling a long list.

**Check** — Check that the 75-minute Contemporary class in Room 2 at 1:30 pm costs $24 and matches the footer. If the last spot disappears, stop offering that booking.

### [Alder Press](skills/folio/references/screens/folioReader.jpg) · Mobile

Anchor the interruption to the next unread sentence. Keep the saved position separate from the daily time limit and make leaving as clear as continuing.

- [Readwise Reader](https://docs.readwise.io/reader/docs/faqs) — Reader distinguishes an earlier reading position from the most recent scroll and offers a way back.
- [YouTube](https://support.google.com/youtube/answer/9012523?hl=en) — A break reminder pauses playback and allows an explicit choice to continue.

The earlier resume marker pointed at whitespace. Preserve the next meaningful unit through an interruption. In a recipe that might be the next instruction, even after text reflows.

**Check** — Change the text size, close the article and reopen it. The marker should still precede “Last winter” even if line breaks change. Check that a five-minute extension leaves the saved words intact.

### [Evenfall](skills/folio/references/screens/nightfall.jpg) · Mobile

Separate a weekly rule from its next occurrence. Show the Friday start and Saturday end on one scale, then identify which days can start a quiet period.

- [Apple Sleep](https://support.apple.com/en-us/108906) — Apple documents a one-time change to the next wake-up separately from editing the full schedule.
- [Android Do Not Disturb](https://support.google.com/android/answer/9069335?hl=en) — Scheduled rules and interruptions allowed from people or apps have distinct settings.

A moon arc made every night look alike. For an overnight shift, draw the interval on a clock scale, specify which dates it crosses, then state which days can start it.

**Check** — Friday 10:30 pm to Saturday 7 am lasts 8 hours 30 minutes on this ordinary night. Deselect Friday and expect a Monday start and Tuesday end. Keep the weekly save scope explicit.

### [Pedalfinch](skills/folio/references/screens/pricing.jpg) · Web

Compare one ride on the same terms. Include the unlock fee and any per-ride limit. Here the fictional day pass covers the whole 75 minutes with no overage.

- [Capital Bikeshare](https://capitalbikeshare.com/pricing) — A day pass includes a limited time per classic bike ride. Longer rides add a per-minute fee.
- [Citi Bike](https://citibikenyc.com/pricing) — The duration included in each ride and the number of rides are separate terms.

Unlimited trips alone could not justify the old savings claim. The fictional pass now states its duration rule. In a phone plan, check whether unlimited calls also cover roaming.

**Check** — Both cost $10 at 60 minutes. Check 59 and 61 minutes, then verify the 75-minute fare of $12.25 and the $2.25 saving. Match the action to the selected fare.

### [Willow Fen](skills/folio/references/screens/fieldlog.jpg) · Mobile

Separate a saved observation from its audio attachment. The kingfisher note uploaded. Its clip is still on the phone. Offer a retry only for that file.

- [eBird Mobile](https://support.ebird.org/en/support/solutions/articles/48000957940-enter-sightings-with-ebird-mobile) — A checklist can be stored on a phone without being submitted to an account.
- [iNaturalist](https://help.inaturalist.org/en/support/solutions/articles/151000192921-how-to-make-an-observation) — An observation can be saved before it is uploaded to the community.
- [Merlin Sound ID](https://support.ebird.org/en/support/solutions/articles/48001185783-sound-id) — Merlin shows the time and frequency pattern of a recording in a spectrogram.

The landscape and portraits gave no clue which attachment failed. The synthetic spectrogram represents the affected file. In an expense app, retry the receipt image without resubmitting the claim.

**Check** — Identify the queued duck and uploaded heron without color. Retry the kingfisher audio twice. Verify one remote clip, three notes and no second heron upload.

## Retrospective comparisons

These examples were evaluated against real products after the original design. The images were retained.

### [Faltwerk](skills/folio/references/screens/exhibition.jpg) · Web

Use one twisting print and the line break in the masthead to identify the festival. Invert the two inks where the timetable begins.

- [Typographics](https://2026.typographics.com/schedule/) — The conference lists its book fair across several shorter talks. A visitor may be available for part of a longer event.

On a festival or open-house agenda, put room and end time beside each start. Keep overlapping choices visible. A poster alone cannot explain a conflict.

**Check** — Can a visitor attend the 11:00–12:00 talk and still catch the exhibition that runs until 18:00? Keep times and venues readable when the title wraps.

### [Hohlraum](skills/folio/references/screens/records.jpg) · Web

Give each release a distinct cover. Align artist and album on the left, price and format on the right so each comparison follows the same path.

- [Stranger Than Paradise](https://www.strangerthanparadiserecords.com/new-releases/) — The shop puts details such as pressing and vinyl color in the release name alongside the price.

When two covers or thumbnails look the same, give the distinguishing edition its own words. Test a bookstore with a hardback and paperback of the same title.

**Check** — Cover the artwork. Identify both €28 double LPs by title and artist. Then try two pressings of one album and check that the edition remains clear.

### [Montella](skills/folio/references/screens/ticket.jpg) · Mobile

Keep station names directly under their respective times. Place coach and seat together and keep the ticket barcode within the first view.

- [Rail Europe](https://help.raileurope.com/article/41598-using-mobile-tickets) — Seat and departure information can live outside the ticket code. A traveler may need both during a trip.

Pair the admission credential with the fact needed just after scanning it, such as seat and section at a theater. The example barcode is decorative and cannot certify entry.

**Check** — At larger type, pair 08:33 with Zürich HB and 10:28 with Lugano. Keep coach 04 and seat 32A findable. Check offline scanning separately with an operator test ticket.

### [Splitlane](skills/folio/references/screens/interval.jpg) · Mobile

Give each round one lane. Inside the current round, pair the seconds left in the effort with the duration of the next recovery.

- [Timer+](https://www.timerplusapp.com/online-timers/hiit/) — The timer sets work duration, recovery duration and round count separately.

In any repeated sequence, distinguish the current step from the whole cycle. On a production line the current rinse can finish without marking the batch complete.

**Check** — Pause at one second, wait two seconds and resume. The recovery jog should start once at 1:00 in round 3. Repeat with the track hidden.

### [Hourmark](skills/folio/references/screens/timeUse.jpg) · Mobile

Use the same categories and order in the daily bars and the weekly breakdown. Pair the total with an exact date range and its comparison period.

- [Apple Screen Time](https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios) — Apple distinguishes day and week reports and labels a daily average.

Name the unit and time window before comparing bars. A weekly total and a daily average answer different questions in a usage or energy report.

**Check** — Tuesday and Thursday both reach 3 h 45 min. Can you spot the extra 30 min of social use on Thursday? Reconcile the categories to 18 h for the week. Distinguish missing data from zero.

### [Briar & Bell](skills/folio/references/screens/checkout.jpg) · Mobile

Keep the bouquet, pickup slot and email visible when a gift message runs long. Mark the four extra characters and put the correction beside the field.

- [Miriam Blooms](https://miriamblooms.com/products/charming-rose-bouquet) — A gift message counter and a delivery or pickup choice sit in the bouquet order form.
- [GOV.UK Design System](https://design-system.service.gov.uk/components/character-count/) — The character count and the error have separate jobs when a submission exceeds its limit.

The four-character highlight is a Folio proposal. In a constrained inscription or refund form, identify exactly what needs fixing and keep the rest of the order intact.

**Check** — Remove “the ” before “first rays”. Verify that the error clears at 50, other fields stay filled and Review order reaches a summary without charging anyone.

### [Rookpress](skills/folio/references/screens/landing.jpg) · Web

Show what a beginner can make beside the session picker. Repeat the per-person price on the reservation button and keep the remaining seats next to the date.

- [Headfirst Bristol](https://www.headfirstbristol.co.uk/whats-on/artist-in-residence/mon-14-dec-linocut-workshop-167083) — The organizer announces a sold-out workshop and an alternative date in the description while the page also shows a ticket action.

Keep availability attached to the particular date a person can book. For a sold-out tour, move the next available time into the date control instead of burying it in prose.

**Check** — Switch to a sold-out workshop. Replace the stale reservation action with the next available date and keep the date choice reachable by keyboard.

### [Parallax](skills/folio/references/screens/availability.jpg) · Web

Keep Shoreditch selected at zero matches. Preview three lenses in Hackney and show the 2.1 miles between branches before asking the renter to switch.

- [Shopify pickup availability](https://shopify.dev/docs/storefronts/themes/delivery-fulfillment/pickup-availability) — The storefront example queries stock by selected variant and identifies locations that can supply it.

Hold the requirement fixed and vary one condition. A different clinic could offer the same appointment type. Distance between branches alone cannot tell a visitor their detour.

**Check** — Keep 12–14 June, PL mount and full frame fixed. At £90 a day expect three alternatives. At £80 expect two. Switch back to Shoreditch and expect zero matches.
