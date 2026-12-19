# SpendWise – Expense Tracker

### Track Smart. Spend Better.

SpendWise is a MERN Stack based Expense Tracker web application that helps users manage their income and expenses in one place. It provides a simple dashboard to monitor financial activity, add transactions, and maintain transaction history.

---

## Project Overview

SpendWise is developed using the MERN Stack (MongoDB, Express.js, React.js and Node.js).

The application allows users to record income and expenses, view their current balance, and manage their transactions through a user-friendly interface.

## Features

- **Dashboard:** Displays total income, total expenses and current balance.
- **Add Transactions:** Add income or expense transactions.
- **Transaction History:** View previously added transactions.
- **Edit Transactions:** Update existing transaction details.
- **Delete Transactions:** Remove unwanted transactions.
- **Input Validation:** Prevents invalid transaction data.
- **Success and Error Messages:** Provides feedback after user actions.
- **Loading Feedback:** Displays a saving state while submitting transactions.
- **Database Persistence:** Stores transaction data in MongoDB.

## Technologies Used

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| MongoDB      | Database                            |
| Express.js   | Backend framework                   |
| React.js     | Frontend library                    |
| Node.js      | JavaScript runtime                  |
| Vite         | Frontend development and build tool |
| Axios        | API communication                   |
| Mongoose     | MongoDB object modelling            |
| Docker       | Containerization                    |
| Git & GitHub | Version control                     |

## Project Structure

```text
SpendWise/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   └── ...
│   └── package.json
│
├── project-workflow/
│   ├── 01-project-plan.md
│   ├── 02-development-log.md
│   ├── 03-code0-usage.md
│   ├── 04-testing-report.md
│   └── 05-verification-checklist.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Docker Desktop

### Option 1: Run using Docker (Recommended)

**Step 1: Clone the repository**

```bash
git clone https://github.com/JatinTalreja-coder/Spend-Wise.git
```

**Step 2: Open the project folder**

```bash
cd Spend-Wise
```

**Step 3: Build and start the containers**

```bash
docker compose up --build -d
```

**Step 4: Open the application**

Visit:

http://localhost:8080

**Step 5: Check running containers**

```bash
docker compose ps
```

**Step 6: View application logs**

```bash
docker compose logs --tail=50
```

**Step 7: Stop the application**

```bash
docker compose down
```

Note: Stopping containers with `docker compose down` does not remove the persisted MongoDB volume.

### Option 2: Run Locally

The project contains separate frontend and backend applications.

Install dependencies in each folder:

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd frontend
npm install
```

Configure the MongoDB connection and frontend API URL using the environment variable names expected by the existing backend and frontend configuration.

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Use the local frontend URL displayed by Vite in the terminal.

## Application Screenshots

### 1. Dashboard

The dashboard displays the total income, total expenses and current balance.

![SpendWise Dashboard](Screenshots/Dashboard.png)

### 2. Transaction History

View and manage your previously added income and expense transactions.

![SpendWise Transaction History](Screenshots/Transaction%20History.png)

### 3. Add Transaction

Add a new income or expense transaction by entering the required details.

![SpendWise Add Transaction](Screenshots/Add%20Transaction.png)

## Backend API

The backend provides REST API functionality for managing transactions.

| Method | Endpoint                | Purpose               |
| ------ | ----------------------- | --------------------- |
| GET    | `/api/transactions`     | Retrieve transactions |
| POST   | `/api/transactions`     | Add a transaction     |
| PUT    | `/api/transactions/:id` | Update a transaction  |
| DELETE | `/api/transactions/:id` | Delete a transaction  |

The backend also provides a health-check endpoint.

## Testing and Verification

### Backend Testing

The backend uses Node.js built-in test runner.

Run the complete backend test suite:

```bash
cd backend
npm test
```

**Verified results:**

- Total tests: 4
- Passed: 4
- Failed: 0

The existing tests cover transaction validation and normalization, invalid transaction values, and backend health-check responses.

### Mongoose Validation

The Transaction model was independently tested using Mongoose document validation.

- Valid transaction data passed validation.
- An invalid negative amount was rejected.
- Validation was performed without saving test documents to MongoDB.

### Frontend Testing

The following functionality was manually tested in the browser:

- Empty required fields were rejected.
- Zero and negative amounts were rejected.
- Valid income transactions were added successfully.
- Valid expense transactions were added successfully.
- Success notification appeared after adding transactions.

### Docker Verification

- Docker Compose configuration validated successfully.
- Backend and MongoDB containers reported healthy status.
- Frontend was accessible at `http://localhost:8080`.
- Backend API responses were checked successfully.
- Frontend production build completed successfully.

**Remaining unverified areas:**

- Full browser CRUD testing.
- Mobile responsiveness.
- API-unavailable error handling.

## Code0 Contribution

Code0 was used to assist with three development review activities as part of the project workflow.

### Activity 1: Backend Validation and Error Handling Review

Code0 reviewed the existing backend transaction validation utility, transaction routes and Express server.

It provided suggestions regarding:

- Missing transaction amount messages.
- Invalid amount data types.
- Transaction type validation.
- MongoDB validation error handling.
- Invalid transaction ID handling.

Existing backend tests were independently executed and passed.

### Activity 2: MongoDB Schema Validation Review

Code0 reviewed the existing Mongoose Transaction model.

It confirmed that the model already includes:

- Required field validation.
- Title and category trimming.
- Positive amount validation.
- Income and expense enum validation.
- Date validation.

Valid and invalid transaction data were independently tested.

### Activity 3: React Frontend Validation and Error Handling Review

Code0 reviewed the React transaction form.

It identified existing functionality for:

- Required fields.
- Positive amount validation.
- API error messages.
- Success notifications.
- Loading feedback.

It suggested improving the specificity of field validation messages.

The three activities were review-only. Code0 did not modify application source files during these reviews.

More details and actual prompts are available in:

`project-workflow/03-code0-usage.md`

## Project Workflow Documentation

Additional project documentation is available in the `project-workflow` folder:

1. `01-project-plan.md` – Project planning and objectives.
2. `02-development-log.md` – Development activities and progress.
3. `03-code0-usage.md` – Code0 assistance and review activities.
4. `04-testing-report.md` – Testing and verification results.
5. `05-verification-checklist.md` – Project completion checklist.

## Future Improvements

- User authentication and individual accounts.
- Monthly expense reports.
- Data visualization and spending charts.
- Export transaction history.
- Improved mobile responsiveness.

## Author

**Jatin Talreja**

GitHub: [JatinTalreja-coder](https://github.com/JatinTalreja-coder)

Project Repository: [SpendWise – Expense Tracker](https://github.com/JatinTalreja-coder/Spend-Wise)

---

_SpendWise – Track Smart. Spend Better._
