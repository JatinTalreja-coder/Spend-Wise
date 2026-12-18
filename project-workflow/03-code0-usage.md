# Code0 Usage Guide

## What this documentation means

This log is for recording development activities where you personally used the Code0 VS Code extension. It should describe what you asked Code0, what it actually helped with, and how you checked the result yourself. The activities and prompts below are suggestions only; their results are intentionally blank until you perform them.

## What to do first

1. Open this SpendWise project folder in VS Code and install/enable the Code0 extension from [its Visual Studio Marketplace page](https://marketplace.visualstudio.com/items?itemName=frigga.code0).
2. Start with **Activity 1** below. Open Code0 in VS Code and paste the prompt as written (or adjust it to match your actual request).
3. Capture a screenshot showing your prompt and Code0's response. Save it in your own evidence folder (for example `project-workflow/evidence/`) and note its filename below. Do not include secrets such as `.env` values.
4. Apply or create only the changes you understand. Review the changed files, run the independent checks listed for that activity, and record the real outcome—including any corrections or failures.
5. Repeat for the other activities. Do not fill in assistance, verification, or outcomes before you actually do the work.

## Suggested activities

### Activity 1: Initial project structure and backend setup

**Prompt to paste into Code0**

> I am learning the MERN stack. Inspect the existing SpendWise workspace and explain its current folder structure, especially the backend package, server entry point, MongoDB setup, routes, and model. Check whether the backend setup is complete. Do not overwrite existing files or create duplicates. If a specific setup step is missing, show the smallest beginner-friendly change; otherwise explain how to start the existing API and what I should verify myself. Do not add authentication or unrelated dependencies.

**Verify independently**

- Compare Code0's explanation or suggestions with the existing backend before accepting any changes.
- Run `npm.cmd install` and `npm.cmd run dev` from `backend/` in PowerShell.
- Visit `http://localhost:5000/api/health` and confirm the response is `{ "status": "ok" }`.
- Review `package.json` and confirm no unrelated dependencies were introduced.

**Activity results — leave blank until completed**

- Activity name:
- Objective:
- Prompt given to Code0:
- Code0 assistance received:
- Independent verification:
- Final outcome:
- Evidence filename(s):

### Activity 2: Express API development

**Prompt to paste into Code0**

> Help me implement or review the SpendWise Express transaction API in `backend/routes/transactions.js`. It should provide GET, POST, PUT, and DELETE routes for transactions, return clear JSON errors, validate required fields and positive amounts, and avoid changing unrelated files. Explain the route flow in beginner-friendly language and do not claim the API works unless it has been tested.

**Verify independently**

- Review every route and the validation messages.
- Start the backend with MongoDB configured, then use an API client to test list, create, edit, and delete.
- Try a missing title, zero/negative amount, invalid type, and malformed ID; record the actual status and message for each.
- Capture the Code0 prompt/response and your own test results without exposing database credentials.

**Activity results — leave blank until completed**

- Activity name:
- Objective:
- Prompt given to Code0:
- Code0 assistance received:
- Independent verification:
- Final outcome:
- Evidence filename(s):

### Activity 3: MongoDB connection and transaction model

**Prompt to paste into Code0**

> Explain how SpendWise connects to MongoDB with Mongoose and review `backend/models/Transaction.js` and `backend/server.js`. Check that the transaction schema represents title, positive amount, income/expense type, category, and date. Suggest only necessary fixes, do not expose or invent credentials, and explain how I can verify the connection locally using my own MongoDB URI.

**Verify independently**

- Check the schema fields and constraints against the application requirements.
- Put your own local connection string in an untracked `backend/.env`; never paste the real value into a screenshot or this log.
- Start the API and confirm the terminal reports a MongoDB connection; verify records persist after an API restart.
- Confirm `.env` is not included in evidence or shared output.

**Activity results — leave blank until completed**

- Activity name:
- Objective:
- Prompt given to Code0:
- Code0 assistance received:
- Independent verification:
- Final outcome:
- Evidence filename(s):

### Activity 4: React frontend and API integration

**Prompt to paste into Code0**

> Help me understand the SpendWise React dashboard and its Axios transaction API integration. Review `frontend/src/App.jsx`, `frontend/src/components/`, and `frontend/src/api/transactions.js`. Check whether the UI supports adding, editing, deleting, and displaying transactions and handles API errors. Suggest small, beginner-friendly fixes only; do not add authentication, state-management libraries, or unrelated features.

**Verify independently**

- Run the backend and frontend and use the UI to add, edit, and delete a transaction.
- Refresh the page and confirm the transaction list and income/expense/balance totals match the stored records.
- Stop the API temporarily and confirm the UI shows an error rather than silently pretending the request succeeded.
- Check the mobile layout at a narrow viewport and capture the actual UI and Code0 evidence separately.

**Activity results — leave blank until completed**

- Activity name:
- Objective:
- Prompt given to Code0:
- Code0 assistance received:
- Independent verification:
- Final outcome:
- Evidence filename(s):

## Reusable activity documentation template

Copy this block for each activity after you complete it:

```text
1. Activity name:
2. Objective:
3. Prompt given to Code0:
4. Code0 assistance received:
5. Independent verification:
6. Final outcome:
Evidence filename(s):
Date completed:
```

Keep the prompt and outcome authentic. If Code0's suggestion did not work or required changes, record that honestly.
