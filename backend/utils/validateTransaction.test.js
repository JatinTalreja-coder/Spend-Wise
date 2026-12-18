const test = require("node:test");
const assert = require("node:assert/strict");
const validateTransaction = require("./validateTransaction");

const validInput = {
  title: "  Groceries ",
  amount: "42.5",
  type: "expense",
  category: "  Food ",
  date: "2026-01-15"
};

test("validates and normalizes transaction values", () => {
  const result = validateTransaction(validInput);

  assert.equal(result.error, undefined);
  assert.equal(result.value.title, "Groceries");
  assert.equal(result.value.amount, 42.5);
  assert.equal(result.value.category, "Food");
  assert.equal(result.value.type, "expense");
  assert.equal(result.value.date.toISOString(), "2026-01-15T00:00:00.000Z");
});

test("rejects a missing title and non-positive amounts", () => {
  assert.equal(validateTransaction({ ...validInput, title: " " }).error, "Title is required.");
  assert.equal(
    validateTransaction({ ...validInput, amount: 0 }).error,
    "Amount must be a number greater than zero."
  );
});

test("rejects unsupported types and invalid dates", () => {
  assert.equal(validateTransaction({ ...validInput, type: "transfer" }).error, "Type must be income or expense.");
  assert.equal(validateTransaction({ ...validInput, date: "not-a-date" }).error, "A valid date is required.");
});
