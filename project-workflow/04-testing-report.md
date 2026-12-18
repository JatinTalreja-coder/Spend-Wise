# Testing Report

## Automated checks

Record each command only after it has actually been run:

| Check | Command | Result |
|---|---|---|
| Backend validation and route tests | `npm.cmd test` from `backend/` | Passed: 4 tests, 0 failures; transaction validation plus health and JSON 404 responses. |
| Frontend production build | `npm.cmd run build` from `frontend/` | Passed: Vite production build completed. |
| Backend dependency audit | `npm.cmd audit` from `backend/` | Passed: 0 vulnerabilities after updating Mongoose and using Node's built-in watch mode. |
| Frontend dependency audit | `npm.cmd audit` from `frontend/` | Passed: 0 vulnerabilities. |

## Manual checks

These require a local MongoDB instance and browser and are not claimed as completed:

- [ ] MongoDB-backed API checks could not be run here; no local `mongod` executable was found.
- [ ] Start MongoDB and the API using the setup instructions.
- [ ] Load the dashboard and check initial totals and empty history.
- [ ] Create income and expense transactions; check totals and displayed values.
- [ ] Edit a transaction and confirm the updated values persist after refresh.
- [ ] Delete a transaction and confirm it is removed after refresh.
- [ ] Try missing fields and non-positive amounts and confirm clear errors.
- [ ] Stop the API and confirm the frontend displays a useful error.
- [ ] Check the interface on a narrow/mobile viewport.

## Test evidence

Add dated commands, actual results, and any screenshots here after performing the checks. Do not mark checks complete based on code inspection alone.
