## Activity 1 – Backend Validation and Error Handling Review

**Prompt:**
I am working on a MERN Expense Tracker project called SpendWise.

I want to improve the backend validation and error handling of my application.

Help me identify common validation problems in an expense tracker API, such as:

1. Empty transaction titles.
2. Missing transaction amounts.
3. Negative or invalid amounts.
4. Invalid transaction types (Income or Expense).
5. Missing categories.
6. Invalid transaction IDs.

Suggest simple and beginner-friendly improvements for handling these cases in an Express.js backend.

Do not rebuild my application or introduce unnecessary dependencies.

Do not overwrite existing files without showing me the proposed changes first.

Explain each suggested improvement and how I can test it independently.

**Objective:**

To review the existing SpendWise backend validation and error-handling functionality and identify possible improvements.

**Code0 Assistance:**

Code0 inspected the existing backend files, including the transaction validation utility, transaction routes and Express server.

It identified existing validation mechanisms and suggested improvements for:

- Missing transaction amount messages.
- Invalid amount data types.
- Transaction type validation.
- MongoDB validation error handling.
- Invalid transaction ID handling.

Code0 provided recommendations without modifying existing files.

**Outcome:**

Code0 successfully reviewed the existing backend and provided recommendations for improving input validation and error handling. No source files were modified during this activity.

**Independent Verification:**

After reviewing Code0's recommendations, I independently ran the existing backend tests using the following commands:

```powershell
node --test utils/validateTransaction.test.js
npm.cmd test
```

**Test Results:**

- Transaction validation tests: 3 passed, 0 failed.
- Complete backend test suite: 4 passed, 0 failed.
- All existing automated tests completed successfully.

**Outcome:**
The existing backend validation and health-check tests passed successfully. Code0's additional recommendations remain suggestions for possible future improvements. No source files were modified during the Code0 review activity.

## Activity 2 – MongoDB Schema Validation Review

**Prompt:**
I am developing SpendWise, a MERN Expense Tracker using MongoDB and Mongoose.

Help me review the validation requirements for my existing Transaction database model.

The transaction contains:

- Title
- Amount
- Type
- Category
- Date

Suggest appropriate Mongoose validation rules for these fields.

Check that:

- Amount must be positive.
- Transaction type only accepts Income or Expense.
- Required fields cannot be empty.
- Date must be valid.

Keep the implementation simple and beginner-friendly.

Do not rebuild the existing database or modify unrelated files. Show proposed changes before applying them.

Explain how I can independently verify the validation rules.

**Objective:**

To review the existing Mongoose Transaction model and verify that appropriate validation rules are applied to transaction fields.

**Code0 Assistance:**

Code0 reviewed `backend/models/Transaction.js` and identified that the existing schema already includes:

- Required validation for all five fields.
- Trimming for title and category.
- Positive amount validation (minimum 0.01).
- Enum validation for income and expense.
- Date validation through Mongoose's Date type.

Code0 recommended keeping the existing implementation without unnecessary changes.

**Outcome:**

Code0 reviewed the existing Transaction model and confirmed that the requested validation rules are already implemented. No source files were modified during this activity.

**Independent Verification:**

I independently tested the Mongoose Transaction model using Node.js without saving any documents to MongoDB.

Test results:

- A valid transaction with an amount of 100 passed validation successfully.
- An invalid transaction with an amount of -10 was rejected.
- Mongoose returned the expected validation error: "Amount must be greater than zero."

**Outcome:**

The existing Mongoose schema validation was successfully verified using valid and invalid transaction data. All tested cases behaved as expected. No source files or database records were modified.

## Activity 3 – React Frontend Validation and Error Handling Review

**Prompt:**
I am developing SpendWise, a MERN Expense Tracker using React and Axios.

Help me review the transaction form's frontend validation and error handling.

I want:

1. Required field validation.
2. Positive amount validation.
3. Clear error messages.
4. A success message after adding a transaction.
5. Proper handling when the backend API is unavailable.
6. Simple loading feedback while submitting a transaction.

Keep the existing design and functionality intact.

Avoid unnecessary dependencies and complicated code.

Show the proposed changes before applying them and explain how I can test each improvement independently.

Do not modify files until I approve the proposed changes.

**Objective:**

To review the frontend transaction form and identify improvements in input validation, error handling and user feedback.

**Code0 Assistance:**

Code0 reviewed `frontend/src/components/TransactionForm.jsx`.

It identified that the existing form already supports:

- Required field validation.
- Positive amount validation.
- API error messages.
- Success notification after adding a transaction.
- Loading feedback using a disabled "Saving..." button.

Code0 suggested improving validation messages by providing separate messages for missing title, category and date.

It also clarified that the existing Retry button reloads transactions rather than resubmitting a failed transaction.

No files were modified during the review.

**Outcome:**

Code0 reviewed the React transaction form and identified one minor usability improvement while confirming that most requested features already exist.

**Independent Verification:**

I manually tested the transaction form in the browser.

**Features tested:**

- Empty category and date fields were rejected by browser validation.
- An amount of 0 and negative amounts were rejected because the minimum amount is 0.01.
- Successfully submitted an income transaction and an expense transaction.
- The success notification appeared after successful submissions.

The browser displayed its built-in validation messages for the invalid form cases.

**Features not yet tested:**

- API-unavailable error handling and the Retry behavior.
- Loading feedback while submitting.
- Editing and deleting transactions, including persistence after refresh.
- Mobile or narrow-screen layout.

**Code0 changes:** None. This was a review-only activity; Code0 did not modify application source files.
