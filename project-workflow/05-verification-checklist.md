# Verification Checklist

## Application setup

- [ ] Install backend and frontend dependencies.
- [ ] Configure a local MongoDB URI in `backend/.env`.
- [ ] Start MongoDB and confirm the API connects successfully.
- [ ] Start the frontend and confirm the dashboard loads.

## Features

- [ ] Create income and expense records with title, amount, category, and date.
- [ ] Verify required fields and positive-amount validation.
- [ ] Confirm dashboard income, expense, and balance totals.
- [ ] Confirm transaction history displays title, amount, category, type, and date.
- [ ] Edit a transaction and verify its persisted values.
- [ ] Delete a transaction and verify it remains deleted after refresh.
- [ ] Confirm errors are visible when the API is unavailable.
- [ ] Check layout and controls at desktop and mobile widths.

## Documentation and Code0

- [ ] Read the root README setup instructions.
- [ ] Perform and document Code0 activities yourself; do not fill in results in advance.
- [ ] Save screenshots/evidence only after each genuine activity and remove secrets from evidence.
- [ ] Add actual automated and manual test outcomes to `04-testing-report.md`.
