# Harbourline Admissions — AI tools mockup

An interactive front-end mockup for **Harbourline University — Admissions**, a fictional university admissions team. All names, places and data are invented. There is no backend: everything runs on static mock data in `src/data/`, and edits reset on reload.

## Screens

- **Applicant record** (`#/applicant`) — the full applicant file with an AI-style smart summary and a Smart Assistant that answers questions from the record.
- **Offer follow-up** (`#/follow-up`) — a work queue of offer holders who haven't responded, a dialer for reminder calls, and a case page where the officer, team lead and manager move a case towards lapsing or withdrawing the offer, with a smart suggestion for the comment.
- **Intake rules** (`#/intake-rules`) — a wizard for faculty intake targets, course groups and eligibility rules (ATAR, prerequisites, Year 12 subjects).

The mockup has no login: on the Offer follow-up pages, use **View as** in the top bar to switch between the Officer, Team Lead and Manager views.

## Stack

Vue 3, TypeScript, Vite, Vue Router (hash history, so deep links work on GitHub Pages).

```sh
npm install
npm run dev     # local dev server
npm run build   # type-check and production build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` under `/harbourline-admissions-ai/`.
