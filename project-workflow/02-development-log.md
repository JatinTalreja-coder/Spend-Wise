# Development Log

## Project setup

- Inspected the workspace before making changes; it was empty and had no existing dependencies or project files.
- Created separate `backend/` and `frontend/` applications using JavaScript.
- Added the Express/Mongoose API, transaction validation, and focused Node.js tests.
- Built a responsive React dashboard with transaction create, edit, delete, history, and summary views.
- Added the SpendWise SVG logo, setup documentation, and Code0 activity guide.

## Verification record

The backend test suite passed all four tests, and the frontend production build completed successfully. Docker Compose configuration and image builds succeeded. The three services started; MongoDB and the backend reported healthy, the backend log confirmed its MongoDB connection, and the frontend and proxied API returned successful responses. See `04-testing-report.md` for the individual checks and the browser tests that remain incomplete.

## Code0 record

Three Code0 review activities were completed and documented in `03-code0-usage.md`:

- Backend validation and error handling review.
- MongoDB Mongoose schema validation review.
- React frontend validation and error handling review.

These activities reviewed existing behavior and proposed improvements; Code0 did not modify application source files. The guide records the prompts, assistance, and verification outcomes, including checks that remain untested.
