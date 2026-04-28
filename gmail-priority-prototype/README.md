# Gmail Priority Highlighter – PM Class Prototype

A single-page React prototype that looks like Gmail and demonstrates priority-email highlighting. No backend, no real Gmail, no extension — just hard-coded mock data and a toggle.

## Run it

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Demo Script (4 steps, ~2 minutes)

**1.** "Here's a typical student inbox: 28 emails, totally mixed bag — recruiters, professors, promos, newsletters all in one pile."

**2.** "Right now, students manually scan to find what matters. It's easy to miss the Stripe coding challenge buried under six promotional emails — and that deadline is tomorrow."

**3.** *(Click the Smart Priority toggle — it turns red and shows ON)*
"With Smart Priority on, the system immediately surfaces what needs attention: two recruiter messages, a professor's project deadline tonight, and FAFSA verification closing tomorrow."

**4.** "Notice each highlight tells you **why** — 'Recruiter or interview', 'Class deadline', 'Contains deadline language'. Transparency builds user trust in the system over time. Bath & Body Works and DoorDash? Never highlighted."

---

## Discussion Fodder

- **Prof. James Rao** (office hours change) is highlighted as "From your professor" — is that right? Could argue either way. Good for a discussion about precision vs. recall tradeoffs.
- **LinkedIn** notification is not highlighted — but it might matter if a recruiter reached out. Where do we draw the line?
- **Canvas grade notification** is filtered out (transactional `.edu` sender) — grades are useful but not urgent. Right call?

## How the classifier works

`src/lib/classify.ts` — a pure function, no side effects, easy to tune.

Priority rules (any match → high):
- **Recruiting**: sender domain in greenhouse.io / lever.co / ashbyhq.com, or subject contains interview/offer/next steps/coding challenge
- **Academic**: sender domain ends `.edu` AND subject contains assignment/exam/grade/office hours/etc.
- **Deadline language**: regex patterns for "action required", "closes in", "due tonight", "final reminder", etc.

Noise filters (force normal even if a priority rule matched):
- Sender local-part is noreply / newsletter / marketing / promotions / notifications
- Snippet contains "unsubscribe" with no urgency match

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- lucide-react icons
