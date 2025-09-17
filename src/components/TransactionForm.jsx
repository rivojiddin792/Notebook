import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";

export default function TransactionForm() {
  const { addTransaction } = useTransactions();
  const [type, setType] = useState("kirim");
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !desc) return;
    addTransaction({
      type,
      amount: parseFloat(amount),
      description: desc,
      date: new Date().toLocaleDateString(),
    });
    setAmount("");
    setDesc("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className={type}  // rangni o'zgartirish uchun
      >
        <option value="kirim">Kirim</option>
        <option value="chiqim">Chiqim</option>
      </select>

      <input
        type="number"
        placeholder="Miqdor"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="text"
        placeholder="Izoh"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <button type="submit">Qo‘shish</button>
    </form>
  );
}
