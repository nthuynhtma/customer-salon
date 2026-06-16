# SEENE Mock Data — Schema Reference

This directory contains exported mock data from `constants/mockData.ts`, formatted as JSON files. Each file follows `{ "table": "...", "schema": {...}, "data": [...] }` so the backend can read schema and sample data from one place.

---

## Tables

### `users`
**File:** `users.json`

Core user accounts and extended beauty profiles. The demo accounts (Sarah, Emily, Fatima) each represent a distinct membership tier. Extended profile fields (hair condition, goals, etc.) are populated only for the primary demo user (Sarah); other users carry `null` for those fields.

| Field | Type | Notes |
|---|---|---|
| `id` | string PK | Slug-style identifier (e.g. `"sarah"`) |
| `name` | string | Full name |
| `firstName` | string | Display name |
| `email` | string unique | Login email |
| `password` | string | Plaintext in mock; hash in production |
| `membership` | enum | `Gold`, `Silver`, `Platinum` |
| `preferredService` | string | Default service preference |
| `points` | integer | Loyalty points balance |
| `beautyScore` | integer 0–100 | Current aggregate beauty score |
| `initials` | string | Avatar initials |
| `age` | integer nullable | User age |
| `preferredStylist` | string nullable | Preferred stylist name |
| `preferredBranch` | string nullable | Preferred salon branch |
| `preferredTime` | string nullable | Preferred booking time description |
| `hairColor` | string nullable | Hair color description |
| `hairLength` | string nullable | Hair length description |
| `lastColoring` | string nullable | Human-readable relative date |
| `hairCondition` | string nullable | E.g. `"Dry Ends"` |
| `damageLevel` | enum nullable | `Low`, `Medium`, `High` |
| `hydration` | enum nullable | `Low`, `Medium`, `High` |
| `goals` | string[] nullable | E.g. `["Shine", "Repair"]` |
| `favoriteServices` | string[] nullable | — |
| `favoriteProducts` | string[] nullable | — |

---

### `beauty_score`
**File:** `beauty_score.json`

A snapshot of a user's beauty score at a point in time, including sub-metric breakdown and the AI insight generated at that time.

| Field | Type | Notes |
|---|---|---|
| `id` | string PK | Generated |
| `userId` | string FK | → `users.id` |
| `overall` | integer 0–100 | Aggregate score |
| `recordedAt` | timestamp | When the snapshot was taken |
| `breakdown` | object[] | Array of `{ label, score, color }` |
| `breakdown[].label` | string | Sub-metric name |
| `breakdown[].score` | integer 0–100 | Sub-metric score |
| `breakdown[].color` | string | Hex color for UI display |
| `aiInsightMessage` | string | AI-generated summary |
| `aiInsightAction` | string | Recommended action |
| `aiInsightUrgency` | enum | `low`, `medium`, `high` |

---

### `appointments`
**File:** `appointments.json`

All appointments for a user — both upcoming (scheduled) and completed (historical timeline). Past appointments include stylist notes and outcome results.

| Field | Type | Notes |
|---|---|---|
| `id` | string PK | — |
| `userId` | string FK | → `users.id` |
| `service` | string | Service name |
| `date` | string | Human-readable; use ISO 8601 in production |
| `time` | string nullable | Human-readable; `null` for past appointments in mock |
| `stylist` | string | Stylist name |
| `branch` | string | Branch name |
| `status` | enum | `upcoming`, `completed`, `cancelled` |
| `notes` | string nullable | Stylist notes (completed only) |
| `results` | string nullable | Outcome summary (completed only) |

---

### `services`
**File:** `services.json`

Service catalog enriched with AI-generated recommendation metadata (match score, confidence, expected outcomes) that are user-specific. In production, the base service record and the per-user recommendation should live in separate tables (`services` and `service_recommendations`).

| Field | Type | Notes |
|---|---|---|
| `id` | string PK | — |
| `name` | string | Service name |
| `duration` | string | Human-readable; store as integer minutes in production |
| `price` | string | Human-readable; store as decimal + currency code in production |
| `stylist` | string nullable | Assigned stylist |
| `branch` | string nullable | Branch |
| `matchScore` | integer 0–100 | AI match score for `matchUserId` |
| `matchUserId` | string FK nullable | → `users.id` (user this match was computed for) |
| `matchReason` | string nullable | Human-readable reason |
| `bookingConfidence` | integer 0–100 nullable | AI confidence for booking recommendation |
| `bookingReason` | string nullable | Recommendation rationale |
| `expectedOutcome` | object nullable | `{ beautyScoreBefore, beautyScoreAfter, colorRetentionBefore, colorRetentionAfter }` |
| `bookingWhyFactors` | object[] nullable | Array of `{ label, value }` factors |

---

### `booking_slots`
**File:** `booking_slots.json`

Available time slots for a given service, branch, and date. The `isRecommended` flag is set by the AI based on user preferences.

| Field | Type | Notes |
|---|---|---|
| `id` | string PK | — |
| `serviceId` | string FK | → `services.id` |
| `branch` | string | Branch name |
| `date` | string | ISO 8601 date |
| `time` | string | Human-readable; use ISO 8601 time in production |
| `available` | boolean | Whether slot can be booked |
| `isRecommended` | boolean | AI-recommended slot based on user preference |

---

### `rewards`
**File:** `rewards.json`

Two logical sub-tables unified into one flat array using a `recordType` discriminator. In production, split into `rewards` and `user_progress`.

| Field | Type | Notes |
|---|---|---|
| `recordType` | enum | `catalog` or `userProgress` |
| `id` | string PK | Present when `recordType = catalog` |
| `title` | string | Reward name — catalog records only |
| `pointsCost` | integer | Points required to redeem — catalog records only |
| `icon` | enum | `droplet`, `shopping-bag`, `award`, `star` — catalog records only |
| `available` | boolean | Whether redeemable now — catalog records only |
| `userId` | string FK | → `users.id` — userProgress records only |
| `label` | string | Metric name (e.g. `"Hair Health"`) — userProgress records only |
| `before` | integer | Score before treatment — userProgress records only |
| `after` | integer | Score after treatment — userProgress records only |
| `unit` | string | Display unit (e.g. `"/100"`) — userProgress records only |

---

### `ai_chat`
**File:** `ai_chat.json`

Chat seed messages and canned AI responses unified into one flat array using a `recordType` discriminator. In production, split into `messages`, `chat_sessions`, and `canned_responses`.

| Field | Type | Notes |
|---|---|---|
| `recordType` | enum | `initial_ai_message`, `initial_booking_message`, or `canned_response` |
| `id` | string PK | — |
| `role` | enum | `user` or `assistant` — message records only |
| `text` | string | Message content — message records only |
| `trigger` | string | Exact user prompt — canned_response records only |
| `response` | string | AI response text — canned_response records only |

---

### `booking_flow`
**File:** `booking_flow.json`

AI-generated booking flow metadata shown during the booking UX: upsell suggestion, score deltas, beauty twin insights, and next revisit milestone. In production, computed at booking time and persisted per booking session.

| Field | Type | Notes |
|---|---|---|
| `bookingSessionId` | string PK | — |
| `userId` | string FK | → `users.id` |
| `serviceId` | string FK | → `services.id` |
| `upsell.service` | string | Upsell service name |
| `upsell.price` | string | Human-readable price |
| `upsell.metricLabel` | string | Metric improved by upsell |
| `upsell.metricDelta` | integer | Points improvement from upsell |
| `upsell.revenueDelta` | string | Human-readable revenue impact |
| `outcome.beautyScoreDelta` | integer | Expected beauty score gain |
| `outcome.colorRetentionDelta` | integer | Expected color retention gain |
| `beautyTwinInsights` | string[] | Behavioural patterns from similar users |
| `nextMilestone.label` | string | Milestone label |
| `nextMilestone.value` | string | Human-readable milestone value |
| `nextMilestone.dateLabel` | string | Date label |
| `nextMilestone.dateValue` | string | Human-readable expected date |

---

## Relationships (Foreign Keys)

```
users.id
  ←── beauty_score.userId
  ←── appointments.userId
  ←── services.matchUserId          (nullable)
  ←── rewards.userId                (userProgress records only)
  ←── booking_flow.userId

services.id
  ←── booking_slots.serviceId
  ←── booking_flow.serviceId
```

## Notes for Backend

- **Price / currency**: stored as human-readable strings in the mock (e.g. `"AED 350"`). In production, store as `{ amount: decimal, currency: "AED" }` or use a minor-units integer.
- **Dates / times**: human-readable strings in the mock. In production, use ISO 8601 timestamps.
- **Passwords**: plaintext in the mock. In production, store as a bcrypt / argon2 hash.
- **services.matchScore / bookingConfidence**: user-specific values computed by the AI recommendation engine. In production, move to a separate `service_recommendations` join table.
- **rewards**: the `catalog` and `userProgress` record types share one file but should become separate tables (`rewards` and `user_progress`) in production.
- **ai_chat**: the three `recordType` values should become separate tables (`messages`, `chat_sessions`, `canned_responses`) in production.
