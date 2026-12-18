const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      maxlength: [100, "Title must be 100 characters or fewer."]
    },
    amount: {
      type: Number,
      required: [true, "Amount is required."],
      min: [0.01, "Amount must be greater than zero."]
    },
    type: {
      type: String,
      required: [true, "Type is required."],
      enum: {
        values: ["income", "expense"],
        message: "Type must be income or expense."
      }
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      maxlength: [50, "Category must be 50 characters or fewer."]
    },
    date: {
      type: Date,
      required: [true, "Date is required."]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
