# Verification Checklist

## Automated checks and Docker

- [x] Run backend tests: 4 passed, 0 failed.
- [x] Build the frontend production bundle.
- [x] Validate the Docker Compose configuration.
- [x] Build the frontend and backend Docker images.
- [x] Start the frontend, backend, and MongoDB services.
- [x] Confirm MongoDB and backend health and verify the backend reports a MongoDB connection.
- [x] Confirm the frontend returns HTTP 200 and the proxied API health endpoint returns `{"status":"ok"}`.
- [x] Confirm the transactions API responds successfully.
- [ ] Verify MongoDB data persists after stopping and recreating the containers.

## Browser features

- [x] Verify blank category/date and non-positive amount form validation.
- [x] Create income and expense transactions and observe the success notification.
- [ ] Confirm dashboard income, expense, and balance totals.
- [ ] Confirm transaction history displays the expected details.
- [ ] Edit a transaction and verify its persisted values.
- [ ] Delete a transaction and verify it remains deleted after refresh.
- [ ] Confirm API-unavailable errors and Retry behavior.
- [ ] Verify loading feedback while submitting.
- [ ] Check layout and controls at desktop and mobile widths.

## Documentation and evidence

- [x] Document the three completed, review-only Code0 activities in `03-code0-usage.md`.
- [x] Record verified test, Docker, and browser results in `04-testing-report.md`.
- [ ] Add genuine dashboard and transaction-history screenshots; placeholders remain until then.
