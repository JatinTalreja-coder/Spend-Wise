import { useCallback, useEffect, useState } from "react";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import { deleteTransaction, fetchTransactions, saveTransaction } from "./api/transactions.js";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTransactions(await fetchTransactions());
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  async function handleSave(transaction) {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await saveTransaction(transaction, editingTransaction?._id);
      setEditingTransaction(null);
      setNotice(editingTransaction ? "Transaction updated." : "Transaction added.");
      await loadTransactions();
      return true;
    } catch (saveError) {
      setError(saveError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(transaction) {
    if (!window.confirm(`Delete "${transaction.title}"? This cannot be undone.`)) return;

    setDeletingId(transaction._id);
    setError("");
    setNotice("");
    try {
      await deleteTransaction(transaction._id);
      setNotice("Transaction deleted.");
      if (editingTransaction?._id === transaction._id) setEditingTransaction(null);
      await loadTransactions();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="SpendWise home">
            <img src="/assets/spendwise-logo.svg" alt="" />
            <span className="brand-copy">
              <strong>SpendWise</strong>
              <span>Track Smart. Spend Better.</span>
            </span>
          </a>
          <div className="header-note"><span className="status-dot" /> Your finances, in focus</div>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">A CLEARER VIEW OF YOUR MONEY</p>
            <h1>Good money habits <span>start here.</span></h1>
            <p className="welcome-copy">Keep track of what comes in, what goes out, and what you have left.</p>
          </div>
          <div className="date-note">
            <span className="date-note-icon" aria-hidden="true">◷</span>
            <span><strong>One step at a time</strong><small>Every transaction adds clarity</small></span>
          </div>
        </section>

        {error && (
          <div className="message-banner error-banner" role="alert">
            <span>{error}</span>
            <button type="button" onClick={loadTransactions}>Retry</button>
          </div>
        )}
        {notice && <div className="message-banner success-banner" role="status">{notice}</div>}

        <SummaryCards transactions={transactions} />

        <div className="workspace-grid">
          <TransactionForm
            editingTransaction={editingTransaction}
            onSave={handleSave}
            onCancel={() => setEditingTransaction(null)}
            saving={saving}
          />
          <TransactionList
            transactions={transactions}
            onEdit={(transaction) => {
              setEditingTransaction(transaction);
              setNotice("");
            }}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </div>

        {loading && <p className="loading-note" role="status">Loading your transactions...</p>}
      </main>

      <footer className="site-footer">
        <span>SpendWise</span>
        <span>A little more mindful, every day.</span>
      </footer>
    </div>
  );
}

export default App;
