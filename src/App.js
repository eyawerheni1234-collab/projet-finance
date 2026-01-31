import React, { useState } from "react";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Math.random(),
      text,
      amount: parseFloat(amount)
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const total = transactions.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div>
      <h1>BudgetWise</h1>
      <h2>Solde Total : {total} DT</h2>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Montant (+ revenu / - dépense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button>Ajouter</button>
      </form>

      <ul>
        {transactions.map((t) => (
          <li key={t.id}>
            {t.text} : {t.amount} DT
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
