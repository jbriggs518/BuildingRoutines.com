# Building Routines — Next Update Staging

Status: **Staged for development** · Last updated: 2026-07-04

This document stages the scope for the next app updates. It consolidates the new
feature requests below with every previously acknowledged item already on record
(press kit + site FAQ) so nothing planned is lost. Items are grouped into a
proposed 1.1 release and a 1.2 follow-up; grouping can shift once engineering
sizing happens in the app repo.

---

## Release 1.1 (in development — previously announced)

Carried forward from the press kit "Coming soon" note and site FAQ. These were
already publicly acknowledged and must ship or be explicitly re-scoped:

- [ ] **On-device voice set logging** — log reps/weight hands-free, processed
      entirely on device (no audio leaves the phone; consistent with the
      "Data Not Collected" privacy label).
- [ ] **Multi-week Programs** — periodized programs spanning multiple weeks,
      building on the existing Block Builder and templates.
- [ ] **Free recovery suite** — recovery tracking in the free tier
      (resting-HR drift, session feedback, rest-day guidance).

## Release 1.2 (this staging request)

### 1. Body metrics: optional weight tracking + BMI

- [ ] **Optional weight tracking** — off by default; enable from Profile.
      Quick-log entry (crown-dialed on Watch, one-tap on iPhone), trend chart,
      optional Apple Health read/write with user permission.
- [ ] **BMI calculation & tracking** — computed on device from height + weight;
      historical BMI trend alongside the weight chart. Present with appropriate
      context (BMI is a screening index, not a diagnosis) and keep the existing
      medical disclaimer next to it.
- [ ] Both metrics feed (optionally) into calorie/macro target suggestions in
      Nutrition — never required.

### 2. Yoga

- [ ] **Full yoga exercise library** — poses/flows added to the exercise
      library with step-by-step how-tos and form references, matching the
      existing 100+ exercise how-to format.
- [ ] **Yoga grouping** — yoga as a first-class routine category: guided
      flows (morning mobility, recovery, strength-complement), duration-based
      blocks in the Block Builder, and yoga sessions recordable from the Watch
      (time + heart rate rather than sets/reps).
- [ ] Yoga sessions count toward Activity rings and appear in Analytics with
      HR-zone breakdown like any other session.

### 3. UI improvements & simplified workout entry

- [ ] **Fewer taps to log a set** — default the next set to the previous
      set's reps/weight; one tap to confirm, adjust only on change.
- [ ] **Streamlined workout start** — surface "repeat last workout" and
      "Today's AI Plan" as single-tap entry points from the home screen.
- [ ] **Simplified exercise picker** — recents/favorites first, smarter search,
      per-muscle-group browsing.
- [ ] General visual simplification pass on the logging screens (reduce
      chrome, larger touch targets mid-workout).

### 4. Apple Watch: heart rate + richer recording (ease of use is imperative)

- [ ] **Heart-rate monitoring for iPhone-initiated workouts** — when a paired
      Watch is connected, phone workouts stream live HR (with zone display)
      exactly like Watch-initiated sessions; gracefully absent when no Watch
      is paired.
- [ ] **Expanded Watch recording** — start any routine type from the wrist
      (strength, yoga, cardio/GPS), not just quick sessions.
- [ ] **Frictionless adding on Watch** — this is the priority:
      - One-tap "repeat last set" complication/action.
      - Crown-dialed logging kept, plus a large single-tap confirm.
      - Start Today's AI Plan directly from the Watch.
      - Offline queue behavior preserved (never lose a set).
- [ ] Watch complications / Smart Stack widget for instant workout start.

### 5. Nutrition: pantry-aware planning + budget savings (Nutrition Pro)

- [ ] **Verify pantry integration end-to-end** — acceptance criteria to test
      in the app (the site already advertises "pantry-aware picks"):
      - Pantry items are excluded from generated shopping lists → smaller,
        more affordable lists.
      - Generative meal plans prefer recipes that consume existing pantry
        items before proposing new purchases.
      - Perishables in the pantry are prioritized before their expiry window.
- [ ] **Savings report** — show money saved over the generated meal-plan
      period: estimated cost with pantry reuse vs. cost if everything were
      purchased new; cumulative savings across plan periods.
- [ ] **Reused vs. new indicators** — in each planned meal, visually tag
      ingredients as "already have" (previously purchased / pantry) vs.
      "need to buy"; shopping list shows only the latter with a count of
      items avoided.
- [ ] **Budget Saver toggle** — plan-level toggle that substitutes the least
      expensive equivalent ingredients (store-brand, seasonal, frozen) vs. the
      default "higher quality / specialty" picks; per-ingredient alternative
      suggestions ("swap ribeye → chuck roast, save ~$7") with macro-equivalence
      preserved.

## Backlog (previously acknowledged, not scheduled)

- iPad and Mac versions (FAQ: "planned for a future update").
- Android version (FAQ: long-term goal).
- Replace the animated press-kit preview with a full screen-recorded demo
  (press.html note).

---

## Notes

- All features must preserve the zero-backend, "Data Not Collected"
  architecture — body metrics, pantry, and pricing data stay on device.
- Ingredient price estimates should be a local dataset or user-editable
  values; no new network calls without a privacy review.
- Website follow-up when 1.2 ships: update the feature explorer (yoga, weight
  /BMI), the Watch section (phone-workout HR), the Nutrition Pro tier list
  (savings report, Budget Saver), FAQ, and the press-kit "Coming soon" note.
