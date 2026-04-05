type SummaryCardsProps = {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  currency: (amount: number) => string;
};

export function SummaryCards({ totalBalance, totalIncome, totalExpenses, currency }: SummaryCardsProps) {
  return (
    <section className="cards">
      <article className="card">
        <p className="card-label">00 Total Balance</p>
        <h2>{currency(totalBalance)}</h2>
      </article>
      <article className="card">
        <p className="card-label">01 Total Income</p>
        <h2 className="positive">{currency(totalIncome)}</h2>
      </article>
      <article className="card">
        <p className="card-label">02 Total Expenses</p>
        <h2 className="negative">{currency(totalExpenses)}</h2>
      </article>
    </section>
  );
}

