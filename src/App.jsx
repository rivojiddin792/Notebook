import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import { TransactionProvider } from "./context/TransactionContext";

export default function App() {
  return (
    <TransactionProvider>
      <div className="app">
        <Header />
        <TransactionForm />
        <TransactionList />
      </div>
    </TransactionProvider>
  );
}
