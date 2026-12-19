# Testing Report

## Automated and build checks

| Check | Command | Result |
|---|---|---|
| Backend tests | `npm.cmd test` from `backend/` | Passed: 4 tests, 0 failures. |
| Frontend production build | `npm.cmd run build` from `frontend/` | Passed: Vite production build completed. |
| Compose configuration | `docker compose config -q` | Passed. |
| Docker image build | `docker compose build` | Passed for frontend and backend; frontend Vite build completed in the image build. |

## Docker runtime checks

- All three Compose services started. MongoDB and the backend reported healthy; the frontend container was running.
- Backend logs confirmed `Connected to MongoDB.`
- Frontend request to `http://localhost:8080/` returned HTTP 200.
- Proxied `http://localhost:8080/api/health` returned `{"status":"ok"}`.
- Proxied `GET /api/transactions` returned successfully with 0 entries at the time of this check.

## Browser checks

The following Activity 3 form checks were manually reported and are documented in `03-code0-usage.md`:

- Empty category and date fields were rejected by browser validation.
- Amounts of 0 and below 0 were rejected by the form's 0.01 minimum.
- An income transaction and an expense transaction were submitted successfully.
- A success notification appeared after successful submissions.

## Not yet verified

- Editing or deleting transactions and confirming persistence after refresh.
- API-unavailable errors, Retry behavior, or loading feedback.
- Mobile/narrow-screen layout.
- MongoDB data persistence across container recreation.
- Screenshot evidence; no screenshots have been added.
