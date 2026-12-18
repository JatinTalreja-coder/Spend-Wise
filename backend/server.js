require("dotenv").config();

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const transactionRoutes = require("./routes/transactions");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/transactions", transactionRoutes);

app.use((_request, response) => {
  response.status(404).json({ message: "The requested endpoint was not found." });
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ message: "Request body must contain valid JSON." });
  }

  console.error(error);
  return response.status(500).json({ message: "An unexpected server error occurred." });
});

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not set. Add it to backend/.env before starting the API.");
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB.");

  app.listen(port, () => {
    console.log(`SpendWise API is running on port ${port}.`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`Unable to start SpendWise API: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = app;
