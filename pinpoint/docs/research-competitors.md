# PinPoint — Competitor & Pattern Research

Researched 2026-12-03. Prices are US list prices from the cited page. App Store prices change by region and over time, so check them again before you quote them. "Unverified" means only one secondary source gave the figure.

## 1. App comparison

| App | Price (US) | Trial | Core retention mechanic | What users complain about |
|---|---|---|---|---|
| **Duolingo (Super)** | $12.99/mo or $59.99/yr in 2025 ([dealnews](https://www.dealnews.com/features/duolingo/cost)). 2026 sources report higher prices ($83.99–95.99/yr, unverified) | 14 days, per a third-party guide | Daily streak, streak freeze, push reminders, home-screen widget. Users on a 7-day streak are 2.4x more likely to return the next day ([Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)). Splitting the streak goal from the streak itself gave +3.3% D14 retention ([Duolingo blog](https://blog.duolingo.com/improving-the-streak)) | People keep the streak alive without learning, guilt-trip notifications, and burnout from the streak ([Android Authority](https://www.androidauthority.com/reasons-give-up-duolingo-streak-3543009)) |
| **Strava** | $11.99/mo or $79.99/yr ([strava.com/pricing](https://strava.com/pricing), updated Jul 2025) | 30 days usually; some offer links give 60 | Social feed, kudos, progress and training log behind Premium, yearly recap | Moving free features behind the paywall caused backlash in 2020 ([Engadget](https://www.engadget.com/strava-is-moving-some-free-features-behind-a-subscription-120156844.html)) and again when Year in Sport went paid-only in Dec 2025 ([road.cc](https://road.cc/content/news/strava-year-sport-now-only-subscribers-317425)) |
| **Whoop** | One $199/yr, Peak $239/yr, Life $359/yr since May 2025 ([whoop.com](https://whoop.com/us/en/membership/), [Engadget](https://engadget.com/2242774/most-expensive-whoop-membership-life-why-pay/)) | No trial found | One daily number, the Recovery score, that tells you what to do today | Price compared with Apple Watch, recovery scores that seem off ([Thingtesting](https://thingtesting.com/brands/whoop/reviews?p=2)), backlash over a broken promise of a free upgrade ([Android Authority](https://www.androidauthority.com/whoop-free-upgrade-backlash-3556183)) |
| **Headspace** | $12.99/mo or $69.99/yr ([headspace.com/buy](https://headspace.com/buy)) | 7 days on monthly, 14 on annual | Trial paywall built into a structured onboarding flow ([dev.to analysis](https://dev.to/paywallpro/free-trial-paywall-examples-in-meditation-apps-1f5g)) and daily sessions | Not researched in depth. Auto-renewal after the trial is the usual friction |
| **Fitbod** | About $15.99/mo or $95.99/yr on the web; App Store prices vary ([Garage Gym Reviews](https://www.garagegymreviews.com/fitbod-review)) | 7 days, and you must pick a plan to start it | Adaptive next workout built from history and recovery | Workouts feel generic or repetitive until the algorithm learns, odd weight and rep advice ([Dr. Muscle review](https://dr-muscle.com/fitbod-workout-app-review/)), no pause and no partial refunds ([Fitbod help](https://help.fitbod.me/hc/en-us/articles/360006368934)) |
| **BJJ Notes** | Listings conflict: $9.99/mo or $44.99/yr, or $8.99/mo, $49.90/yr and $149 lifetime ([App Store](https://apps.apple.com/us/app/-/id6474161419)) | Not stated | Session journal and progress tracking | No reviews found |
| **BJJBuddy** | $5.99/mo or $39.99/yr ([App Store](https://apps.apple.com/us/app/bjjbuddy-bjj-tracker-journal/id1063025257)) | Not stated | Charts of taps and submissions, HealthKit | No reviews found |
| **Marune** | Peak $8.99/mo or $49.99/yr (an older listing showed $71.99/yr) ([App Store](https://apps.apple.com/us/app/marune/id1405069801)) | Not stated | Martial-arts training tracker | No reviews found |
| **Post Black Belt** | From $3.99/mo; Master $39.99/yr ([App Store](https://apps.apple.com/us/app/id1673061463)) | Not stated | BJJ journal | The developer says updates may be slow because it is a solo project |
| **New BJJ loggers** (RollJournal, BetterBJJ, BJJ Logger) | Free plus in-app purchases; prices not found | — | All of them pitch "log in <60s", "30 seconds" or voice logging ([RollJournal](https://apps.apple.com/us/app/rolljournal/id6751984288), [BetterBJJ](https://apps.apple.com/app/betterbjj/id6757527700)) | Developers lead with typing friction. That suggests it is the known pain point (an inference, not verified against user reviews) |

"Grapple" and "Roll Tracker" turned up no exact match. The closest was Grapl (AI coaching, Pro price not shown). The searches found no Reddit complaints.

**Benchmarks** (RevenueCat, which sells subscription tooling, so its numbers may be biased):
- Hard paywalls convert about 10.7% by Day 35, against about 2.1% for freemium. Retention of annual subscribers after a year is about the same, 27% vs 28% ([RevenueCat 2026](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026)).
- Trials of 17–32 days convert at a median of 42.5%, against 25.5% for trials of 4 days or less (same source).
- Health and fitness apps tend to use mixed free and paid tiers ([Singular](https://www.singular.net/blog/subscription-apps/)).

**PinPoint's pricing:** $7.99/mo and $59.99/yr sit inside the BJJ app range ($39.99–49.99/yr) at the top end, and below Strava and Headspace. The $59.99/yr price matches Duolingo's 2025 annual price.

**Platform constraint:** PinPoint is a web app. On iOS, web push only works once the user has added the app to the Home Screen, and only after a tap ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)). So the reminder feature depends on an "Add to Home Screen" step.

## 2. Patterns worth copying, ranked by impact vs effort

| # | Pattern (source) | PinPoint feature | Impact | Effort |
|---|---|---|---|---|
| 1 | **Streak with a freeze** (Duolingo) | **Weekly class streak**: count weeks with at least 2 check-ins, not days, because BJJ isn't daily. Give 1 free freeze per month for injury or travel. It reuses check-in data. `StreakDisplay.jsx` exists, but no weekly logic was found in `src/lib/progress.js` | High retention | Low |
| 2 | **One-number daily insight** (Whoop) | **One line after check-in**, e.g. "Tapped from Side Control 3 of your last 5 rolls → next focus: frames." It closes the loop and shows the app is learning | High retention and high Pro value | Low (rules on existing check-ins) |
| 3 | **Reminder at the right moment** (Duolingo push and widget) | **Pre-class reminder** at the class time the user picks: "Tonight's focus: ___". It needs a PWA manifest plus an add-to-Home-Screen prompt on iOS, so ship the manifest first and push second | High retention | Medium |
| 4 | **Paywall after value, with a long trial** (Headspace/Fitbod placement, RevenueCat trial-length data) | Show the paywall **after the 3rd check-in**, when the first pattern exists, not at signup. Offer a **14-day+ trial on annual only**, and make annual the default and highlighted plan | High revenue | Low (Stripe Checkout trial) |
| 5 | **Weekly recap card** (Strava, Whoop weekly) | **Sunday pattern card**: sessions, most common tap position, focus attempt rate. This is the Pro "weekly pattern report", shown in the app first; email can wait | Medium retention, high Pro value | Low |
| 6 | **Adaptive next step that explains itself** (Fitbod) | Show **"Why this focus"** under the cue, e.g. "because you got tapped from back twice." It counters Fitbod's "feels generic" complaint during cold start. `focusReason()` in `src/lib/progress.js` may already cover this | Medium trust and conversion | Low |
| 7 | **Goal separate from the streak** (Duolingo +3.3% D14) | Let the user set **target classes per week** (1–5) during onboarding. The streak counts toward that goal, not a fixed number | Medium retention | Low |
| 8 | **Speed claim as positioning** (BJJ loggers) | Market it as **"4 taps, under 10 seconds"** and keep it true. No free-text box anywhere | Medium acquisition | None |

Suggested build order: 1, 2, 4, 6 (all low effort, data already exists), then 5 and 7, then 3 (needs PWA and push setup).

## 3. What NOT to copy

- **Daily streaks and guilt-trip notifications** (Duolingo). Students train 2–4x a week, so a daily streak would punish rest days and push "gaming the streak" over training. Use weekly streaks and a single reminder per class day.
- **Moving free features behind the paywall later** (Strava, 2020 and 2025). The free/Pro line should be final at launch. Free keeps belt-level focus, check-ins and the streak. Pro adds personalization, 30-day insights and the weekly report. Never take a free feature away.
- **Hardware-tier pricing and broken promises** (Whoop). Keep two prices and no tiers. Don't announce perks you might take back.
- **Social feed, kudos, leaderboards** (Strava). They break the product rule, and comparing yourself to others pushes white belts toward ego rolling.
- **Journals, free-text notes, technique libraries** (BJJ Notes, BJJBuddy, Marune). That is the logging-app category PinPoint is positioned against, and typing friction is the pain point competitors keep trying to fix.
- **AI chat coach** (Grapl). It adds cost and typing, and it dilutes "ONE focus".
- **Hard paywall before any value**. RevenueCat shows hard paywalls convert better, but PinPoint's value shows up only after a few check-ins. Gate personalization after check-in 3, not the first screen.
- **No pause and no refunds** (Fitbod complaints). Let users pause through the Stripe customer portal during injury, which is common in BJJ, so they don't cancel.
