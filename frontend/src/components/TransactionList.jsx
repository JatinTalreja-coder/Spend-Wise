const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric"
});

function TransactionList({ transactions, onEdit, onDelete, deletingId }) {
  return (
    <section className="panel history-panel">
      <div className="panel-heading history-heading">
        <div>
          <p className="eyebrow">YOUR ACTIVITY</p>
          <h2>Recent transactions</h2>
        </div>
        <span className="transaction-count">{transactions.length} {transactions.length === 1 ? "entry" : "entries"}</span>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">↗</span>
          <h3>Your story starts here</h3>
          <p>Add your first income or expense to see it in your history.</p>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Transaction</th>
                <th scope="col">Category</th>
                <th scope="col">Date</th>
                <th scope="col">Type</th>
                <th scope="col" className="amount-heading">Amount</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction._id}>
                  <td>
                    <div className="transaction-name">
                      <span className={`transaction-marker ${transaction.type}`} aria-hidden="true">
                        {transaction.type === "income" ? "+" : "−"}
                      </span>
                      <strong>{transaction.title}</strong>
                    </div>
                  </td>
                  <td><span className="category-label">{transaction.category}</span></td>
                  <td className="date-cell">{dateFormatter.format(new Date(transaction.date))}</td>
                  <td><span className={`type-label ${transaction.type}`}>{transaction.type}</span></td>
                  <td className={`amount-cell ${transaction.type}`}>
                    {transaction.type === "expense" ? "−" : "+"}{currency.format(Number(transaction.amount))}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-button"
                        type="button"
                        aria-label={`Edit ${transaction.title}`}
                        onClick={() => onEdit(transaction)}
                      >✎</button>
                      <button
                        className="icon-button delete-button"
                        type="button"
                        aria-label={`Delete ${transaction.title}`}
                        onClick={() => onDelete(transaction)}
                        disabled={deletingId === transaction._id}
                      >×</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
