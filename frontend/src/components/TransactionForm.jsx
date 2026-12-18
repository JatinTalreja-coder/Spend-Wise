import { useEffect, useState } from "react";

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

const emptyForm = {
  title: "",
  amount: "",
  type: "expense",
  category: "",
  date: getTodayDate()
};

function TransactionForm({ editingTransaction, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        title: editingTransaction.title,
        amount: String(editingTransaction.amount),
        type: editingTransaction.type,
        category: editingTransaction.category,
        date: new Date(editingTransaction.date).toISOString().slice(0, 10)
      });
    } else {
      setForm({ ...emptyForm, date: getTodayDate() });
    }
    setFormError("");
  }, [editingTransaction]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const amount = Number(form.amount);

    if (!form.title.trim() || !form.category.trim() || !form.date) {
      setFormError("Please complete every field.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError("Enter an amount greater than zero.");
      return;
    }

    setFormError("");
    const saved = await onSave({
      ...form,
      title: form.title.trim(),
      category: form.category.trim(),
      amount
    });
    if (saved && !editingTransaction) {
      setForm({ ...emptyForm, date: getTodayDate() });
    }
  }

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{editingTransaction ? "UPDATE DETAILS" : "YOUR MONEY, ORGANIZED"}</p>
          <h2>{editingTransaction ? "Edit transaction" : "Add a transaction"}</h2>
        </div>
        {editingTransaction && (
          <button className="text-button" type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <label className="field field-wide">
          <span>Transaction name</span>
          <input
            name="title"
            value={form.title}
            onChange={updateField}
            placeholder="e.g. Monthly groceries"
            maxLength="100"
            required
          />
        </label>

        <label className="field">
          <span>Amount (₹)</span>
          <div className="input-prefix">
            <span aria-hidden="true">₹</span>
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={updateField}
              placeholder="0.00"
              required
            />
          </div>
        </label>

        <label className="field">
          <span>Type</span>
          <select name="type" value={form.type} onChange={updateField}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label className="field">
          <span>Category</span>
          <input
            name="category"
            value={form.category}
            onChange={updateField}
            placeholder="e.g. Food"
            maxLength="50"
            list="category-suggestions"
            required
          />
          <datalist id="category-suggestions">
            <option value="Food" />
            <option value="Transport" />
            <option value="Housing" />
            <option value="Utilities" />
            <option value="Health" />
            <option value="Shopping" />
            <option value="Salary" />
            <option value="Other" />
          </datalist>
        </label>

        <label className="field">
          <span>Date</span>
          <input name="date" type="date" value={form.date} onChange={updateField} required />
        </label>

        {formError && <p className="form-error field-wide" role="alert">{formError}</p>}
        <button className="primary-button field-wide" type="submit" disabled={saving}>
          {saving ? "Saving..." : editingTransaction ? "Save changes" : "Add transaction"}
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
