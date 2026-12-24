# Backplan

Most planners start from today and hope. Backplan starts from the deadline.

Give it a goal, a deadline, the steps in order with how many work days each
one takes, and the days you refuse to work. Backplan places every step
backwards from the deadline, skips your protected days, keeps a buffer at
the end, and tells you plainly whether the plan fits. If it does not fit,
it says by how many days and names the only levers you have: cut a step,
shrink a step, start earlier, or give up a protected day.

Built solo for Cosmo Hacks 2026 (Middle/High School division), theme:
Tech for Student & Community Life. Students do not usually miss deadlines
because they lack a to-do list. They miss because nobody showed them, early
enough, that the work does not fit in the days they actually have.

## Try it

Open `index.html` in any browser. No build step, no account, no server.
A sample plan loads first so you can see it work, then edit anything.

## What it does

- Backward scheduling: steps are placed from the deadline backwards, so
  the last step ends right before your buffer, not whenever you get to it.
- Protected days: holidays, family days, and rest days are skipped, and
  a step that spans one simply continues after it.
- A plain verdict: fits with N spare days, or short by N days, with the
  levers named. No fake encouragement.
- A day strip showing work days, protected days, buffer, and spare days
  at a glance. Hover a square to see which step owns that day.
- Paste import: paste a list of steps, one per line, with day counts like
  "Draft the essay - 2 days", and Backplan turns it into steps.
- Check off steps as you finish them; progress is counted in the verdict.
- Share links: the whole plan travels inside the link itself. Nothing is
  sent to a server.
- Calendar export: download an .ics file and import the plan into any
  calendar app.
- Local save: edits save in your browser automatically.

## How it works

One static HTML file, plain JavaScript, no dependencies. The scheduling
core is a set of pure functions (backward placement, day classification,
paste parsing, ICS generation, share-link encoding) that the page and the
tests share, so the tested code is the shipped code.

Run the tests with:

```
node test.js
```

All dates are handled in UTC internally so time zones and daylight saving
never shift a work day.

## AI Use Disclosure

AI tools were used during development for code generation, testing, and
writing, as allowed by Cosmo Hacks rules. The project idea, scope, and
final decisions are the author's (TheCrabbypatty), and the author (TheCrabbypatty) can explain how every
part works.


## Last Updated

<!-- TIMESTAMP_START -->
_Last updated: 2026-12-24 21:51 UTC_
<!-- TIMESTAMP_END -->
