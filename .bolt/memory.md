# Project memory

## Product intent & audience

- Study Assistant web app for students/learners: type any study topic (e.g. "Operating Systems", "Newton's Laws", "SQL Joins") and get AI-generated notes + practice questions.
- Supports study, revision, and self-assessment; includes a quiz mode for active recall.

## Brand personality & voice

- Educational, helpful, clean, and clear.
- User-facing error states are explicit and actionable (e.g., prompts user to add API key via Secrets when no provider is configured).

## Visual design & UX direction

- Card-based UI with good spacing and readable fonts; Tailwind theme includes a primary color ramp plus reusable button/card styles.
- Dark mode toggle fixed top-right; preference remembered.
- History sidebar on the left; on mobile it becomes a swipe-out panel. Regenerate button reloads fresh content for the same topic.
- Notes card layout: title, overview, numbered key points (4–6), and a green "Key Takeaways" box.
- Practice questions section: 8 questions (5 MCQ with 4 options, 3 short-answer), each with a "Show Answer" toggle.
- Quiz Mode: one question at a time, live score counter, progress bar, final score screen with retake.
- Loading spinner shown while content generates. Lucide React icons used throughout (e.g., database icon at top center for Secrets entry).

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind CSS + Lucide React; JSX only; React hooks for state; no extra UI/icon packages.
- Path alias `@/` maps to `src/` (e.g., `@/components/Foo`).
- Componentized: `NotesCard`, `QuestionCard`, `Sidebar`, `QuizMode` as separate components.
- Search history stored in `localStorage`; clickable to reload a topic, with remove/clear entries.
- AI generation runs through a small serverless/edge function (not direct browser fetch) to avoid exposing the API key; supports OpenAI or Anthropic with automatic fallback.
- Required secrets: `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` (user adds via Secrets); frontend build passes and AI function is deployed.

## Open questions & assumptions

- API key must be supplied by the user before generation works; until then the app shows a clear "configure provider" message.
- History currently stores topics only — unclear whether it should also cache generated notes/questions for offline reload vs. always re-fetch.
- Future provider expansion beyond OpenAI/Anthropic not yet decided.