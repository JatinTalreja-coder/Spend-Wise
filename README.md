# SpendWise

**Track Smart. Spend Better.**

![SpendWise wallet logo](frontend/public/assets/spendwise-logo.svg)

SpendWise is a simple MERN expense tracker for recording income and expenses, organizing transactions by category, and monitoring your current balance.

It can be used to track personal or business income and expenses, helping reduce reliance on handwritten records.

## Features

- Dashboard with total income, total expenses, and current balance
- Create, edit, and delete transactions
- Transaction history with title, amount, category, type, and date
- Required-field, positive-amount, transaction-type, and date validation
- Responsive layout with visible API error messages

## Technologies

- MongoDB and Mongoose
- Node.js and Express
- React and Vite
- Axios
- CSS

## Run with Docker

### Prerequisites

- Docker Desktop (Windows or macOS), or Docker Engine with the Docker Compose plugin (Linux)
- Docker Compose v2 (`docker compose` commands)
- Docker must be running

No separate Node.js or MongoDB installation is needed for this option.

### Build and start

From the project root, run:

```powershell
docker compose up --build -d
```

The first build downloads the required base images and can take a few minutes. Compose starts the frontend, backend, and a local MongoDB container. It uses `mongodb://mongodb:27017/spendwise` for the backend connection; `mongodb` is the Compose service name. These Docker settings do not read or overwrite `backend/.env` or `frontend/.env`.

### Open the application and API

- Frontend: <http://localhost:8080>
- Backend health check: <http://localhost:8080/api/health>
- Backend API: use the `/api/transactions` endpoints through `http://localhost:8080`

The frontend's Nginx server forwards `/api` requests to the backend over the private Compose network. The backend and MongoDB ports are not published to your computer; MongoDB is only reachable by the other Compose services.

### Check containers and logs

```powershell
docker compose ps
docker compose logs backend
docker compose logs mongodb
docker compose logs frontend
```

Add `-f` to a logs command to follow new log messages, for example `docker compose logs -f backend`. The backend log should report `Connected to MongoDB.` after startup.

### Stop the application and keep its data

```powershell
docker compose down
```

This stops and removes the containers but keeps MongoDB's data in the named `mongodb_data` volume. Starting the app again with `docker compose up -d` reuses that data. To intentionally remove the saved database as well, run `docker compose down -v`; this permanently deletes the MongoDB data volume.

## Project structure

```text
SpendWise/
├── .gitignore
├── docker-compose.yml
├── package-lock.json
├── backend/
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── models/                 # Mongoose transaction schema
│   ├── routes/                 # Transaction CRUD API
│   ├── utils/                  # Input validation and tests
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   └── server.test.js
├── frontend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── nginx.conf              # Serves the app and proxies /api to the backend
│   ├── public/assets/          # SpendWise logo
│   ├── index.html
│   ├── src/
│   │   ├── api/                # Axios API calls
│   │   ├── components/         # Summary, form, and history
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── project-workflow/
│   ├── 01-project-plan.md
│   ├── 02-development-log.md
│   ├── 03-code0-usage.md
│   ├── 04-testing-report.md
│   └── 05-verification-checklist.md
└── README.md
```

## Requirements

- Node.js 20.19 or newer with npm
- MongoDB running locally, or a MongoDB connection URI you can access

## Installation

Open two terminals from the project root.

### Backend and MongoDB configuration

```powershell
cd backend
npm.cmd install
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGODB_URI` to your own MongoDB connection string. For a local MongoDB server, the example value is:

```text
MONGODB_URI=mongodb://127.0.0.1:27017/spendwise
```

Keep `.env` private; do not commit or share credentials.

Start the API from the `backend/` directory:

```powershell
npm.cmd run dev
```

The API uses port `5000` by default. Its health check is at `http://localhost:5000/api/health`.

### Frontend

In the second terminal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173`). The frontend calls `http://localhost:5000/api` by default. To use a different API base URL, create `frontend/.env` with:

```text
VITE_API_URL=http://localhost:5000/api
```

## Available commands

Run these commands from their respective directories:

| Directory | Command | Purpose |
|---|---|---|
| `backend/` | `npm.cmd run dev` | Start the API with automatic restart |
| `backend/` | `npm.cmd start` | Start the API |
| `backend/` | `npm.cmd test` | Run backend validation and route tests |
| `frontend/` | `npm.cmd run dev` | Start the Vite development server |
| `frontend/` | `npm.cmd run build` | Create the frontend production build |

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/transactions` | List transactions |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

Transactions use `title`, `amount`, `type` (`income` or `expense`), `category`, and `date`.

## Screenshots

These are placeholders only; no screenshots have been captured or added yet.

- **Dashboard:** Pending — `project-workflow/evidence/dashboard.png`
- **Transaction history:** Pending — `project-workflow/evidence/transaction-history.png`

## Code0 contribution

Three Code0 review activities are documented in [`project-workflow/03-code0-usage.md`](project-workflow/03-code0-usage.md):

1. Backend validation and error handling review.
2. MongoDB Mongoose schema validation review.
3. React frontend validation and error handling review.

In all three activities, Code0 reviewed the existing code and provided findings or recommendations. These were review-only activities; Code0 did not modify source files.

## Verification status

- Backend tests: 4 passed, 0 failed.
- Mongoose amount validation: a valid amount passed validation and an invalid negative amount was rejected.
- Frontend browser checks: income and expense submissions succeeded and displayed a success notification.
- Frontend production build: passed.
- Docker: Compose configuration, image builds, and runtime checks passed. The backend connected to MongoDB; the frontend and proxied API responded successfully.

Editing and deleting transactions, persistence after refresh or container recreation, API-unavailable handling, loading feedback, and mobile layout have not been verified. See [`project-workflow/04-testing-report.md`](project-workflow/04-testing-report.md) for details.
