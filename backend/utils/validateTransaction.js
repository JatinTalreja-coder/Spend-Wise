const allowedTypes = new Set(["income", "expense"]);

function validateTransaction(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Provide transaction details." };
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const category = typeof input.category === "string" ? input.category.trim() : "";
  const amount = Number(input.amount);
  const type = input.type;
  const date = input.date;

  if (!title) return { error: "Title is required." };
  if (title.length > 100) return { error: "Title must be 100 characters or fewer." };
  if (input.amount === "" || !Number.isFinite(amount) || amount <= 0) {
    return { error: "Amount must be a number greater than zero." };
  }
  if (!allowedTypes.has(type)) return { error: "Type must be income or expense." };
  if (!category) return { error: "Category is required." };
  if (category.length > 50) return { error: "Category must be 50 characters or fewer." };
  if (!date || Number.isNaN(new Date(date).getTime())) return { error: "A valid date is required." };

  return {
    value: {
      title,
      amount,
      type,
      category,
      date: new Date(date)
    }
  };
}

module.exports = validateTransaction;
