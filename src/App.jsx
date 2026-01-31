import { useState } from "react";
import Chat from "./components/chat";


function App() {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (e) => {
    e.preventDefault();

    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        desc,
        amount: Number(amount)
      }
    ]);

    setDesc("");
    setAmount("");
  };

  const balance = transactions.reduce(
    (total, t) => total + t.amount,
    0
  );

  return (
    <div className="container">
      <h1>💰 BudgetWise</h1>
      <h2>Solde : {balance} DT</h2>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="+ Revenu / - Dépense"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <button>Ajouter</button>
      </form>

      <ul>
        {transactions.map((t) => (
          <li
            key={t.id}
            className={t.amount >= 0 ? "income" : "expense"}
          >
            {t.desc} : {t.amount} DT
          </li>
        ))}
      </ul>
      <chat/>
    </div>
  );
}

export default App;
