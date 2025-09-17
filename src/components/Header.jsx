import { useTransactions } from "../context/TransactionContext";

export default function Header() {
  const { transactions } = useTransactions();

  const totalIncome = transactions
    .filter((t) => t.type === "kirim")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "chiqim")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <header>
      <h1>Money Notebook</h1>
      <h2>Balans: {balance} so‘m</h2>
      <div className="stats">
        <span className="income">+{totalIncome} so‘m</span>
        <span className="expense">–{totalExpense} so‘m</span>
      </div>
    </header>
  );
}
