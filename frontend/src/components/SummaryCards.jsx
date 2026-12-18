const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function SummaryCards({ transactions }) {
  const totals = transactions.reduce(
    (summary, transaction) => {
      summary[transaction.type] += Number(transaction.amount);
      return summary;
    },
    { income: 0, expense: 0 }
  );
  const balance = totals.income - totals.expense;

  const cards = [
    { label: "Total income", value: totals.income, icon: "↗", tone: "income" },
    { label: "Total expenses", value: totals.expense, icon: "↘", tone: "expense" },
    { label: "Current balance", value: balance, icon: "₹", tone: "balance" }
  ];

  return (
    <section className="summary-grid" aria-label="Financial summary">
      {cards.map((card) => (
        <article className={`summary-card ${card.tone}`} key={card.label}>
          <div className="summary-topline">
            <span>{card.label}</span>
            <span className="summary-icon" aria-hidden="true">{card.icon}</span>
          </div>
          <strong>{currency.format(card.value)}</strong>
          <span className="summary-caption">Across all recorded transactions</span>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;
