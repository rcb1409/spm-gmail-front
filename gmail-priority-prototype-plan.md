# Gmail Priority Highlighter: Frontend Prototype Plan

## Goal
A single-page React prototype that **looks like Gmail** and demonstrates priority-email highlighting. No backend, no real Gmail, no extension. Hard-coded mock inbox + a toggle that switches the feature on and off. Built for a PM class demo.

## The killer demo move
A single toggle at the top: **"Smart Priority: OFF | ON"**.
- OFF: looks like a normal cluttered inbox
- ON: 5 to 7 emails light up with a colored left border, a priority chip, and a one-line "why" reason

That before/after contrast in 2 seconds is what sells the concept. Build everything around it.

## Tech stack
- Vite + React + TypeScript
- Tailwind CSS for styling
- `lucide-react` for icons (matches Gmail's icon style closely enough)
- No router, no state library, no backend, no API calls
- Single page, single component tree, hard-coded data

## File structure
```
gmail-priority-prototype/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── mockEmails.ts
    ├── lib/
    │   └── classify.ts
    └── components/
        ├── Sidebar.tsx
        ├── Toolbar.tsx
        ├── PriorityToggle.tsx
        ├── EmailList.tsx
        └── EmailRow.tsx
```

## Step-by-step plan for Claude Code

### Step 1: Scaffold
```bash
npm create vite@latest gmail-priority-prototype -- --template react-ts
cd gmail-priority-prototype
npm install
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p
```

Configure Tailwind: set `content: ["./index.html", "./src/**/*.{ts,tsx}"]` in `tailwind.config.js`. Replace `src/index.css` with the three Tailwind directives.

### Step 2: Mock data (`src/data/mockEmails.ts`)
Define a `MockEmail` type and export an array of 25 to 30 emails. Carefully curate the mix so the demo lands:

- **3 recruiter emails** (high priority): Stripe coding challenge, Greenhouse interview invite, Garmin offer next steps
- **3 professor / academic emails** (high priority): assignment deadline, grade posted, office hours change. Use `.edu` senders.
- **2 deadline-y admin emails** (high priority): registration closes, FAFSA reminder
- **1 personal / club email** (normal): Telugu Velugu event RSVP
- **8 to 10 promotional emails** (normal, should NOT light up): Bath & Body Works, DoorDash, Spotify Wrapped, Uber, Amazon, etc.
- **3 to 5 newsletters** (normal): Morning Brew, Substack writers, GitHub digest
- **2 ambiguous emails** (judgment calls): a casual professor email with no urgency, a LinkedIn notification. Good discussion fodder for the PM class.

Each email object:
```ts
type MockEmail = {
  id: string;
  sender: string;       // display name
  senderEmail: string;  // for domain checks
  subject: string;
  snippet: string;      // 80-120 chars, the preview text
  timestamp: string;    // human-readable, e.g. "10:42 AM" or "Yesterday"
  read: boolean;
  hasAttachment?: boolean;
};
```

Order them realistically (newest first, mix of read and unread). Make subject + snippet pairs feel real. Bad mock data ruins the demo.

### Step 3: Classifier (`src/lib/classify.ts`)
A pure function with no side effects:
```ts
export type Classification = {
  priority: 'high' | 'normal';
  reason: string | null;  // shown as the "why" tooltip
  category: 'academic' | 'recruiting' | 'deadline' | 'noise' | 'normal';
};

export function classify(email: MockEmail): Classification;
```

Rules (any match → `high`, with a human-readable `reason`):

**Urgency keywords** in subject or snippet (case-insensitive):
`deadline`, `due`, `urgent`, `asap`, `today`, `tomorrow`, `final reminder`, `last chance`, `action required`, `expires`, `closes`
→ reason: `"Contains deadline language"`

**Academic** (sender domain ends `.edu` AND subject matches academic keywords like `assignment`, `homework`, `exam`, `grade`, `project`, `lecture`, `office hours`)
→ reason: `"From your professor"` or `"Class deadline"`

**Recruiting** (sender domain in `greenhouse.io`, `lever.co`, `ashbyhq.com`, `workday.com`, `myworkdayjobs.com`, OR subject contains `interview`, `offer`, `next steps`, `coding challenge`, `phone screen`, `onsite`)
→ reason: `"Recruiter or interview"`

**Noise filters** (force `normal` even if a priority rule matched):
- Sender local-part is `noreply`, `no-reply`, `newsletter`, `marketing`, `promotions`, `notifications`
- Snippet contains `unsubscribe` AND no urgency keyword

Keep the keyword arrays as top-of-file constants so they're easy to tune.

### Step 4: Visual design

The whole prototype lives or dies on whether it feels like Gmail. Aim for visual mimicry, not pixel perfection.

**Layout:**
- Top bar: search bar (decorative, not functional), Gmail logo on the left, user avatar on the right
- Left sidebar (240px): "Compose" button, then nav items (Inbox, Starred, Sent, Drafts, etc.) with icon + label
- Main area: toolbar row, then the email list

**Colors (light theme only is fine):**
- Background: `#f6f8fc`
- Cards: white
- Sidebar selected item: `#d3e3fd`
- Borders / dividers: `#e5e7eb`
- Priority highlight: red-rose `#e11d48` for left border, with `rgba(225, 29, 72, 0.06)` background tint that fades right

**Email row:**
- Single line: sender name (160px, bold if unread), subject + snippet on one line (truncate with ellipsis), timestamp on the right (80px)
- Hover: subtle shadow, slight background change
- Unread: bolder text, white background; read: lighter gray text
- Density: ~36px row height, like Gmail's "Default" view

### Step 5: `PriorityToggle.tsx`
A pill switch at the top of the email list area:
- Two states: OFF / ON
- ON state shows a small badge counter: "5 high priority"
- Toggling re-renders the list with or without highlight classes applied
- Lift state up to `App.tsx`, pass `priorityEnabled` down as a prop

This is THE component for the demo. Make it look intentional and product-y, not like a debug switch.

### Step 6: `EmailRow.tsx`
Props: `email: MockEmail`, `priorityEnabled: boolean`.

Inside: compute `classify(email)` once. If `priorityEnabled && classification.priority === 'high'`:
- Add left border (4px solid red-rose)
- Add background gradient tint
- Render a small priority chip next to the subject: a colored dot + the `reason` text in muted color
- Optional: a small "Priority" pill on the right next to timestamp

Otherwise render plain.

### Step 7: `App.tsx` wires everything
```
<Sidebar />
<MainArea>
  <Toolbar />
  <PriorityToggle />
  <EmailList emails={mockEmails} priorityEnabled={priorityEnabled} />
</MainArea>
```

That's it. `useState` for `priorityEnabled`. No router, no context, no reducer.

### Step 8: README with demo script
A short README that includes a 4-step demo flow he can read off during the PM class:
1. "Here's a typical student inbox: 28 emails, mixed bag."
2. "Today, students manually scan to find what matters. Easy to miss the recruiter email buried under 6 promos."
3. *Toggle ON.* "With Smart Priority on, the system surfaces what needs attention: 2 recruiter messages, a professor's deadline reminder, registration closing tomorrow."
4. "Each highlight tells you WHY, so users build trust in the system over time."

## Acceptance criteria
- [ ] `npm run dev` starts the prototype on localhost
- [ ] Looks recognizably like Gmail at a glance (sidebar, toolbar, dense email list)
- [ ] Toggle switches highlights on and off instantly with no flicker
- [ ] With toggle ON, exactly the curated "should highlight" emails light up
- [ ] Promotional and newsletter emails never light up, even when toggle is ON
- [ ] Each highlighted row shows a one-line reason
- [ ] No console errors
- [ ] Renders cleanly on a laptop screen at 1440px wide

## What to skip
- Dark theme
- Click-into-email view (rows are not clickable)
- Compose modal
- Search functionality
- Real animations beyond Tailwind hover transitions
- Settings page
- Mobile responsive
- Tests

## Stretch (only if core is done early)
1. **"Why?" tooltip on hover** showing the matched rule (e.g. "Sender domain: stripe.com, Subject keyword: 'next steps'").
2. **Counter chip** on the toggle: "5 priority emails surfaced".
3. **Category color coding**: academic = blue, recruiting = green, deadline = red.
4. **Dark theme parity** for screenshots.

## Claude Code starter prompt
When you open Claude Code, paste this as your first message:

> Read `gmail-priority-prototype-plan.md` in the project root. Execute Step 1 (scaffold) end-to-end, then stop and show me the result before moving to Step 2.

Walking it step by step keeps the agent honest and lets you inspect the mock data and the classifier independently before they're glued together in the UI.
