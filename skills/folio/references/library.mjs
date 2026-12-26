export const library = [
  {
    "id": "exhibition",
    "name": "Faltwerk",
    "category": "Events",
    "style": "Graphic",
    "url": "",
    "tags": "typography schedule timetable festival event exhibition art yellow indigo poster listing conference swiss",
    "screens": {
      "Web": {
        "filename": "exhibition.jpg",
        "idea": "Use one twisting print and the line break in the masthead to identify the festival. Invert the two inks where the timetable begins.",
        "check": "Can a visitor attend the 11:00–12:00 talk and still catch the exhibition that runs until 18:00? Keep times and venues readable when the title wraps."
      }
    },
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Typographics",
          "url": "https://2026.typographics.com/schedule/",
          "observed": "The conference lists its book fair across several shorter talks. A visitor may be available for part of a longer event."
        }
      ],
      "transfer": "On a festival or open-house agenda, put room and end time beside each start. Keep overlapping choices visible. A poster alone cannot explain a conflict."
    }
  },
  {
    "id": "records",
    "name": "Hohlraum",
    "category": "Commerce",
    "style": "Graphic",
    "url": "",
    "tags": "record label music album gallery shop cover grid swiss price catalog collection",
    "screens": {
      "Web": {
        "filename": "records.jpg",
        "idea": "Give each release a distinct cover. Align artist and album on the left, price and format on the right so each comparison follows the same path.",
        "check": "Cover the artwork. Identify both €28 double LPs by title and artist. Then try two pressings of one album and check that the edition remains clear."
      }
    },
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Stranger Than Paradise",
          "url": "https://www.strangerthanparadiserecords.com/new-releases/",
          "observed": "The shop puts details such as pressing and vinyl color in the release name alongside the price."
        }
      ],
      "transfer": "When two covers or thumbnails look the same, give the distinguishing edition its own words. Test a bookstore with a hardback and paperback of the same title."
    }
  },
  {
    "id": "ledger",
    "name": "Sprigbook",
    "category": "Dashboard",
    "style": "Editorial",
    "url": "",
    "tags": "expenses finance fintech chart transaction ledger analytics account bank graph budget table",
    "screens": {
      "Web": {
        "filename": "ledger.jpg",
        "idea": "Select a day on the month chart to explain the bar with its own dated transactions. Keep the daily average, month total and selected subtotal visually distinct.",
        "check": "The June 29 payments of $1,100 and $66.50 should explain $1,166.50. Select a $0 day, then clear the filter. Keep the June total at $13,969.70."
      }
    },
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Monarch Reports",
          "url": "https://help.monarch.com/hc/en-us/articles/21846787088916-Using-Reports",
          "observed": "Selecting a bar narrows the transactions below to the selected period."
        },
        {
          "product": "PocketSmith",
          "url": "https://learn.pocketsmith.com/transactions/6a6X8SseDBKmmGjRfHeFaS/transactions-page-graphs-and-charts/6a6X8SseDCwj62zooBiVBg",
          "observed": "The transaction graph pairs period amounts with an average for comparison."
        }
      ],
      "transfer": "The previous tooltip pointed at a date missing from the list. In any report, including build failures, make the selected bar, filtered rows and subtotal explain the same slice."
    }
  },
  {
    "id": "ticket",
    "name": "Montella",
    "category": "Travel",
    "style": "Graphic",
    "url": "",
    "tags": "boarding pass transit travel illustration orange train ticket journey reservation wallet barcode",
    "screens": {
      "Mobile": {
        "filename": "ticket.jpg",
        "idea": "Keep station names directly under their respective times. Place coach and seat together and keep the ticket barcode within the first view.",
        "check": "At larger type, pair 08:33 with Zürich HB and 10:28 with Lugano. Keep coach 04 and seat 32A findable. Check offline scanning separately with an operator test ticket."
      }
    },
    "paper": "#c4d8d4",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Rail Europe",
          "url": "https://help.raileurope.com/article/41598-using-mobile-tickets",
          "observed": "Seat and departure information can live outside the ticket code. A traveler may need both during a trip."
        }
      ],
      "transfer": "Pair the admission credential with the fact needed just after scanning it, such as seat and section at a theater. The example barcode is decorative and cannot certify entry."
    }
  },
  {
    "id": "trail",
    "name": "Hillfold",
    "category": "Travel",
    "style": "Graphic",
    "url": "",
    "tags": "hiking outdoors nature hike route trailhead topography circuit loop mountain map elevation chart profile distance",
    "screens": {
      "Mobile": {
        "filename": "trail.jpg",
        "idea": "Connect the map and profile with the same trailhead and pass markers. The height of Juniper Pass and the total climbing required are different measurements.",
        "check": "Start and finish at Pine Gate at 1,306 m. Find the 1,680 m pass at 4.0 km and the 4.4 km return. Can you distinguish the 460 m of climbing from the elevation difference?"
      }
    },
    "paper": "#e9dac8",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Washington Trails Association",
          "url": "https://www.wta.org/go-hiking/hikes/lake-22-lake-twenty-two",
          "observed": "The Lake 22 guide separates elevation gain from highest point and includes trailhead directions and map access."
        },
        {
          "product": "Hiking Project",
          "url": "https://www.hikingproject.com/trail/7090182/fernhill-loop-trail",
          "observed": "The loop description relates the starting point and direction of travel to the climbs."
        }
      ],
      "transfer": "The old mountain postcard gave no starting point. Pair two projections of one trip, such as a race map and elevation profile, with shared landmarks. This is a fictional route."
    }
  },
  {
    "id": "booking",
    "name": "Ondine Studio",
    "category": "Booking",
    "style": "Editorial",
    "url": "",
    "tags": "calendar schedule classes date dance studio time fitness yoga education event serif reservation checkout",
    "screens": {
      "Mobile": {
        "filename": "booking.jpg",
        "idea": "Put duration, room and cost in every class row. Repeat the selected session and price at booking so they remain visible when scrolling.",
        "check": "Check that the 75-minute Contemporary class in Room 2 at 1:30 pm costs $24 and matches the footer. If the last spot disappears, stop offering that booking."
      }
    },
    "paper": "#e5cfc9",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Plié",
          "url": "https://www.plie.co.uk/classes/adult-ballet-beginner-improver-2",
          "observed": "The class page puts the time, length and fee near the booking link."
        },
        {
          "product": "Central School of Ballet",
          "url": "https://www.centralschoolofballet.co.uk/dance-classes-courses/adult-dance-classes/",
          "observed": "The studio addresses full classes and asks dancers to check the booking details."
        }
      ],
      "transfer": "The old footer showed a generic class price. Carry the actual session into the action area so a visitor can confirm a date and time even after scrolling a long list."
    }
  },
  {
    "id": "interval",
    "name": "Splitlane",
    "category": "Timer",
    "style": "Graphic",
    "url": "",
    "tags": "timer countdown interval running sport workout focus session stopwatch pause controls dark mode progress",
    "screens": {
      "Mobile": {
        "filename": "interval.jpg",
        "idea": "Give each round one lane. Inside the current round, pair the seconds left in the effort with the duration of the next recovery.",
        "check": "Pause at one second, wait two seconds and resume. The recovery jog should start once at 1:00 in round 3. Repeat with the track hidden."
      }
    },
    "paper": "#d8d9cd",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Timer+",
          "url": "https://www.timerplusapp.com/online-timers/hiit/",
          "observed": "The timer sets work duration, recovery duration and round count separately."
        }
      ],
      "transfer": "In any repeated sequence, distinguish the current step from the whole cycle. On a production line the current rinse can finish without marking the batch complete."
    }
  },
  {
    "id": "folioReader",
    "name": "Alder Press",
    "category": "Reading",
    "style": "Editorial",
    "url": "",
    "tags": "article reader publication magazine book reading daily time limit focus pause reminder usage controls bookmark saved position reflow",
    "screens": {
      "Mobile": {
        "filename": "folioReader.jpg",
        "idea": "Anchor the interruption to the next unread sentence. Keep the saved position separate from the daily time limit and make leaving as clear as continuing.",
        "check": "Change the text size, close the article and reopen it. The marker should still precede “Last winter” even if line breaks change. Check that a five-minute extension leaves the saved words intact."
      }
    },
    "paper": "#e1d8c6",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Readwise Reader",
          "url": "https://docs.readwise.io/reader/docs/faqs",
          "observed": "Reader distinguishes an earlier reading position from the most recent scroll and offers a way back."
        },
        {
          "product": "YouTube",
          "url": "https://support.google.com/youtube/answer/9012523?hl=en",
          "observed": "A break reminder pauses playback and allows an explicit choice to continue."
        }
      ],
      "transfer": "The earlier resume marker pointed at whitespace. Preserve the next meaningful unit through an interruption. In a recipe that might be the next instruction, even after text reflows."
    }
  },
  {
    "id": "nightfall",
    "name": "Evenfall",
    "category": "Schedule",
    "style": "Graphic",
    "url": "",
    "tags": "wind down sleep bedtime routine schedule settings focus quiet hours reminders notifications dark night recurring weekdays wellness",
    "screens": {
      "Mobile": {
        "filename": "nightfall.jpg",
        "idea": "Separate a weekly rule from its next occurrence. Show the Friday start and Saturday end on one scale, then identify which days can start a quiet period.",
        "check": "Friday 10:30 pm to Saturday 7 am lasts 8 hours 30 minutes on this ordinary night. Deselect Friday and expect a Monday start and Tuesday end. Keep the weekly save scope explicit."
      }
    },
    "paper": "#d5d0df",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Apple Sleep",
          "url": "https://support.apple.com/en-us/108906",
          "observed": "Apple documents a one-time change to the next wake-up separately from editing the full schedule."
        },
        {
          "product": "Android Do Not Disturb",
          "url": "https://support.google.com/android/answer/9069335?hl=en",
          "observed": "Scheduled rules and interruptions allowed from people or apps have distinct settings."
        }
      ],
      "transfer": "A moon arc made every night look alike. For an overnight shift, draw the interval on a clock scale, specify which dates it crosses, then state which days can start it."
    }
  },
  {
    "id": "timeUse",
    "name": "Hourmark",
    "category": "Dashboard",
    "style": "Utility",
    "url": "",
    "tags": "time use insights screen time analytics activity report weekly habits data stacked bar chart comparison category breakdown productivity",
    "screens": {
      "Mobile": {
        "filename": "timeUse.jpg",
        "idea": "Use the same categories and order in the daily bars and the weekly breakdown. Pair the total with an exact date range and its comparison period.",
        "check": "Tuesday and Thursday both reach 3 h 45 min. Can you spot the extra 30 min of social use on Thursday? Reconcile the categories to 18 h for the week. Distinguish missing data from zero."
      }
    },
    "paper": "#d1dbec",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Apple Screen Time",
          "url": "https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios",
          "observed": "Apple distinguishes day and week reports and labels a daily average."
        }
      ],
      "transfer": "Name the unit and time window before comparing bars. A weekly total and a daily average answer different questions in a usage or energy report."
    }
  },
  {
    "id": "pricing",
    "name": "Pedalfinch",
    "category": "Pricing",
    "style": "Graphic",
    "url": "",
    "tags": "compare pricing comparison plans rates travel bicycle bike hire rental fare calculator duration slider day pass savings",
    "screens": {
      "Web": {
        "filename": "pricing.jpg",
        "idea": "Compare one ride on the same terms. Include the unlock fee and any per-ride limit. Here the fictional day pass covers the whole 75 minutes with no overage.",
        "check": "Both cost $10 at 60 minutes. Check 59 and 61 minutes, then verify the 75-minute fare of $12.25 and the $2.25 saving. Match the action to the selected fare."
      }
    },
    "paper": "#ffdc41",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "Capital Bikeshare",
          "url": "https://capitalbikeshare.com/pricing",
          "observed": "A day pass includes a limited time per classic bike ride. Longer rides add a per-minute fee."
        },
        {
          "product": "Citi Bike",
          "url": "https://citibikenyc.com/pricing",
          "observed": "The duration included in each ride and the number of rides are separate terms."
        }
      ],
      "transfer": "Unlimited trips alone could not justify the old savings claim. The fictional pass now states its duration rule. In a phone plan, check whether unlimited calls also cover roaming."
    }
  },
  {
    "id": "checkout",
    "name": "Briar & Bell",
    "category": "Checkout",
    "style": "Illustrated",
    "url": "",
    "tags": "guest checkout form validation error recovery shopping commerce ecommerce pickup flowers order gift message field character limit receipt",
    "screens": {
      "Mobile": {
        "filename": "checkout.jpg",
        "idea": "Keep the bouquet, pickup slot and email visible when a gift message runs long. Mark the four extra characters and put the correction beside the field.",
        "check": "Remove “the ” before “first rays”. Verify that the error clears at 50, other fields stay filled and Review order reaches a summary without charging anyone."
      }
    },
    "paper": "#e0e5d8",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Miriam Blooms",
          "url": "https://miriamblooms.com/products/charming-rose-bouquet",
          "observed": "A gift message counter and a delivery or pickup choice sit in the bouquet order form."
        },
        {
          "product": "GOV.UK Design System",
          "url": "https://design-system.service.gov.uk/components/character-count/",
          "observed": "The character count and the error have separate jobs when a submission exceeds its limit."
        }
      ],
      "transfer": "The four-character highlight is a Folio proposal. In a constrained inscription or refund form, identify exactly what needs fixing and keep the rest of the order intact."
    }
  },
  {
    "id": "landing",
    "name": "Rookpress",
    "category": "Landing page",
    "style": "Illustrated",
    "url": "",
    "tags": "workshop course linocut printmaking editorial illustration product hero reservation date class availability studio art",
    "screens": {
      "Web": {
        "filename": "landing.jpg",
        "idea": "Show what a beginner can make beside the session picker. Repeat the per-person price on the reservation button and keep the remaining seats next to the date.",
        "check": "Switch to a sold-out workshop. Replace the stale reservation action with the next available date and keep the date choice reachable by keyboard."
      }
    },
    "paper": "#eee8d9",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Headfirst Bristol",
          "url": "https://www.headfirstbristol.co.uk/whats-on/artist-in-residence/mon-14-dec-linocut-workshop-167083",
          "observed": "The organizer announces a sold-out workshop and an alternative date in the description while the page also shows a ticket action."
        }
      ],
      "transfer": "Keep availability attached to the particular date a person can book. For a sold-out tour, move the next available time into the date control instead of burying it in prose."
    }
  },
  {
    "id": "availability",
    "name": "Parallax",
    "category": "Search",
    "style": "Utility",
    "url": "",
    "tags": "search no results zero matches empty state filters availability location recovery catalog alternatives preview camera lens rental dates inventory pickup",
    "screens": {
      "Web": {
        "filename": "availability.jpg",
        "idea": "Keep Shoreditch selected at zero matches. Preview three lenses in Hackney and show the 2.1 miles between branches before asking the renter to switch.",
        "check": "Keep 12–14 June, PL mount and full frame fixed. At £90 a day expect three alternatives. At £80 expect two. Switch back to Shoreditch and expect zero matches."
      }
    },
    "paper": "#eee7d6",
    "research": {
      "kind": "comparison",
      "sources": [
        {
          "product": "Shopify pickup availability",
          "url": "https://shopify.dev/docs/storefronts/themes/delivery-fulfillment/pickup-availability",
          "observed": "The storefront example queries stock by selected variant and identifies locations that can supply it."
        }
      ],
      "transfer": "Hold the requirement fixed and vary one condition. A different clinic could offer the same appointment type. Distance between branches alone cannot tell a visitor their detour."
    }
  },
  {
    "id": "fieldlog",
    "name": "Willow Fen",
    "category": "Sync",
    "style": "Utility",
    "url": "",
    "tags": "offline sync synchronization reconnect retry failed upload local saved queued error recovery field notes observations journal birding wildlife attachment audio recording spectrogram",
    "screens": {
      "Mobile": {
        "filename": "fieldlog.jpg",
        "idea": "Separate a saved observation from its audio attachment. The kingfisher note uploaded. Its clip is still on the phone. Offer a retry only for that file.",
        "check": "Identify the queued duck and uploaded heron without color. Retry the kingfisher audio twice. Verify one remote clip, three notes and no second heron upload."
      }
    },
    "paper": "#eee2c9",
    "research": {
      "kind": "revision",
      "sources": [
        {
          "product": "eBird Mobile",
          "url": "https://support.ebird.org/en/support/solutions/articles/48000957940-enter-sightings-with-ebird-mobile",
          "observed": "A checklist can be stored on a phone without being submitted to an account."
        },
        {
          "product": "iNaturalist",
          "url": "https://help.inaturalist.org/en/support/solutions/articles/151000192921-how-to-make-an-observation",
          "observed": "An observation can be saved before it is uploaded to the community."
        },
        {
          "product": "Merlin Sound ID",
          "url": "https://support.ebird.org/en/support/solutions/articles/48001185783-sound-id",
          "observed": "Merlin shows the time and frequency pattern of a recording in a spectrogram."
        }
      ],
      "transfer": "The landscape and portraits gave no clue which attachment failed. The synthetic spectrogram represents the affected file. In an expense app, retry the receipt image without resubmitting the claim."
    }
  },
  {
    "id": "destination",
    "name": "Headway",
    "category": "Editor",
    "style": "Utility",
    "url": "",
    "tags": "preview output hardware bus transit destination display sign typography editor LED dot matrix route abbreviation overflow fit text truncation label width",
    "screens": {
      "Web": {
        "filename": "destination.jpg",
        "idea": "Preview the same route on both physical displays at a shared dot pitch. Keep VICTORIA PARK on the front while editing only the shorter side label.",
        "check": "Try the full label with route 28 on the 96-column sign. It needs 136 columns. VIC PARK uses 92. Confirm that editing or undoing the side label leaves the 144-column front unchanged."
      }
    },
    "paper": "#dbe2eb",
    "research": {
      "kind": "origin",
      "sources": [
        {
          "product": "PTD Blueprinter",
          "url": "https://www.publictransitdata.net/en/ptd-blueprinter/",
          "observed": "The editor configures multiple displays with destination-specific layouts and a live preview."
        },
        {
          "product": "Hanover HELEN",
          "url": "https://mb-web.co.uk/themanual.pdf#page=12",
          "observed": "The manual defines sign size in dots and previews the destination on different sign layouts."
        },
        {
          "product": "Klim Type Foundry",
          "url": "https://klim.co.nz/fonts/soehne/",
          "observed": "The Söhne specimen connects type to subway wayfinding and exposes individual glyphs."
        }
      ],
      "transfer": "Keep a common scale when comparing physical outputs. A shipping label editor could preview one order number across two printer widths. Test actual glyphs and preserve the original where it fits."
    }
  }
]
