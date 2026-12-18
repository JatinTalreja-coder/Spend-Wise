const express = require("express");
const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");
const validateTransaction = require("../utils/validateTransaction");

const router = express.Router();

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

router.get("/", async (_request, response, next) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1, createdAt: -1 });
    response.json(transactions);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (request, response, next) => {
  const result = validateTransaction(request.body);
  if (result.error) return response.status(400).json({ message: result.error });

  try {
    const transaction = await Transaction.create(result.value);
    return response.status(201).json(transaction);
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (request, response, next) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: "Transaction ID is invalid." });
  }

  const result = validateTransaction(request.body);
  if (result.error) return response.status(400).json({ message: result.error });

  try {
    const transaction = await Transaction.findByIdAndUpdate(request.params.id, result.value, {
      new: true,
      runValidators: true
    });

    if (!transaction) {
      return response.status(404).json({ message: "Transaction was not found." });
    }

    return response.json(transaction);
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (request, response, next) => {
  if (!isValidId(request.params.id)) {
    return response.status(400).json({ message: "Transaction ID is invalid." });
  }

  try {
    const transaction = await Transaction.findByIdAndDelete(request.params.id);
    if (!transaction) {
      return response.status(404).json({ message: "Transaction was not found." });
    }

    return response.json({ message: "Transaction deleted." });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
