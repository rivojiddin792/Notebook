import { useTransactions } from "../context/TransactionContext";

export default function TransactionList() {
  const { transactions, deleteTransaction } = useTransactions();

  if (transactions.length === 0)
    return <p className="transaction-list-empty">empty</p>;

  return (
    <ul className="transaction-list">
      {transactions.map((t) => (
        <li key={t.id} className={`row ${t.type}`}>
          <div className="info">
            <span className="desc">{t.description}</span>
            <span className="date">{t.date}</span>
          </div>
          <div className="amount">
            <span>
              {t.type === "kirim" ? "+" : "-"}
              {t.amount} so‘m
            </span>
            <button onClick={() => deleteTransaction(t.id)}>❌</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
