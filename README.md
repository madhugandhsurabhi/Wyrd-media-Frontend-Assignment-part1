# Frontend assignment: "What do I do first?"

This repo is a working copy of one screen from a production studio's work tracker: **All work**, a list of 50 jobs across 5 clients. Every item has the same visual weight, so the late and blocked work hides among the rest.

![The starting screen](docs/starting-screen.png)

All names, clients and brands in this repo are made up.

## Your task

**1. Decide what matters (in your notes).** Write down the 3 questions a person opening this screen at 10 am most wants answered.

**2. Redesign the screen so each of those questions can be answered in under 5 seconds.** You may remove, group, hide behind a click, or reorder anything. You may not drop information the person needs.

**3. Build it here.** Change this page in place: HTML/CSS/JS, or move it to React or any framework you like. It must:

- work on a laptop screen and a phone screen, in light and dark themes
- read the real data from `data/` (filters must work on the data, not on a hard-coded mockup)
- show three states: normal, empty (no data), and overloaded (5x the normal data)

**Time:** about 5 hours in total. Take up to 5 days.

**AI tools are allowed.** Add a short note on how you used them.

## Run it

No install needed. From this folder:

```bash
python3 -m http.server 8000
# or: npx serve .
```

Then open http://localhost:8000. (Opening `index.html` directly won't load the data, because browsers block `fetch` from `file://`.)

## The data

- `data/work-items.json`: `today` (treat this as the current date) and the 50 `items`. Each has `id`, `title`, `client`, `brand`, `type`, `status` (`todo`, `in_progress`, `client_review`, `blocked`, `done`), `priority` (`low`, `normal`, `high`, `urgent`), `owners` (initials) and `due` (YYYY-MM-DD).
- `data/people-and-clients.json`: who the initials belong to, and each client's brands.

You may add fields if your design needs them; say which and why.

## How to submit

1. Click **Use this template** (or fork) to make your own copy, and work there. Please don't open pull requests against this repo.
2. Commit as you go: we read your commit history to see how the design changed.
3. Deploy it (Vercel, Netlify or GitHub Pages) and send us:
   - the link to your repo
   - the live link
   - a short note (max 1 page): your 3 questions, and what you removed, grouped and moved, and why.

## What we look at

- **Clarity and hierarchy:** the 3 questions are answerable at a glance; late work is obvious without reading.
- **What you cut or grouped, and why:** clear reasons tied to what the person needs.
- **Built page quality:** the live link works on phone and laptop, with real data and both themes.
- **States and real data:** empty and overloaded states handled well.
- **Consistency:** the same spacing, type sizes and colours throughout.
- # All Work – Frontend Assignment

## 1. Three Questions the Dashboard Should Answer

When someone opens the All Work screen at 10 AM, they should be able to answer these three questions quickly:

### Q1. What are today's high-priority deliverables?

Users should be able to identify high-priority tasks and determine which ones are due today using the Priority and Due Date filters.

### Q2. What work is overdue or blocked and needs immediate attention?

The Needs Attention section highlights the number of overdue and blocked tasks, helping users identify work that requires immediate attention.

### Q3. What tasks are assigned to a particular team member, and what is their current workload?

The Owner filter allows users to select a specific team member and view their assigned tasks. The table displays the corresponding client, status, priority, and due date, making it easier to understand each person's responsibilities.

## 2. Design Decisions

To make these answers accessible within a few seconds, I made the following changes:

- Added a Needs Attention section with overdue and blocked task counts.
- Added filters for priority, due date, status, and owner.
- Made the filters work together so users can narrow down tasks using multiple criteria.
- Kept important task information, including client, status, priority, assigned owners, and due date, visible in the work table.
- Added visual indicators to make different task statuses easier to identify.
- Highlighted overdue tasks to draw attention to deadlines.
- Added light and dark theme options.
- Improved the layout for smaller screens using responsive styling.
- Added an empty state message when no tasks are available or when filters return no results.

## 3. Information Grouped, Moved, or Removed

- Grouped overdue and blocked task counts under Needs Attention because both require attention from the team.
- Kept all filtering controls together so users can narrow down tasks without navigating away from the page.
- Kept task details together in the table to make ownership, progress, and deadlines easier to understand.
- Reduced unnecessary visual emphasis so important information, such as overdue tasks and task status, stands out more clearly.

## 4. Data States

The dashboard supports three data states:

- **Normal:** Displays the original 50 tasks.
- **Empty:** Displays an empty state message when there are no tasks.
- **Overloaded:** Displays five times the original dataset (250 tasks) to test how the layout handles larger amounts of information.

The summary counts, owner filter, client information, and task table update when switching between data states.

## 5. Additional Features

- Dynamically populated owner filter based on available task data.
- Combined filtering by priority, due date, status, and owner.
- Dynamic overdue and blocked task counts.
- Responsive layout for laptop and mobile screens.
- Light and dark theme toggle.
- Empty state handling for both empty datasets and filters with no matching results.

