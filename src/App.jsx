import { useState, useEffect } from "react";

function App() {
  const STORAGE_KEY = "my_expense_transactions";

  const [transactions, setTransactions] = useState(() => {
    // Initialize state from localStorage only once
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || amount === "") {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = { title, amount: Number(amount) };

    if (editIndex !== null) {
      const updated = [...transactions];
      updated[editIndex] = newTransaction;
      setTransactions(updated);
      setEditIndex(null);
    } else {
      setTransactions([...transactions, newTransaction]);
    }

    setTitle("");
    setAmount("");
  };

  const handleDelete = (index) => {
    const updated = transactions.filter((_, i) => i !== index);
    setTransactions(updated);
  };

  const handleEdit = (index) => {
    const t = transactions[index];
    setTitle(t.title);
    setAmount(t.amount);
    setEditIndex(index);
  };

  const total = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f0f0",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#fff",
          borderRadius: "10px",
          padding: "30px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1>Expense Tracker</h1>
        <h3>Total Balance: {total}</h3>

        <form onSubmit={handleSubmit} style={{ marginTop: "15px" }}>
          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              background: editIndex !== null ? "orange" : "green",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            {editIndex !== null ? "Update" : "Add Transaction"}
          </button>
        </form>

        <hr style={{ margin: "20px 0" }} />

        <h2>History</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {transactions.map((t, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                background: "#f9f9f9",
                padding: "10px",
                marginBottom: "8px",
                borderRadius: "6px",
                borderLeft: `6px solid ${t.amount < 0 ? "red" : "green"}`,
              }}
            >
              <span>
                {t.title} - <b>{t.amount}</b>
              </span>
              <span>
                <button
                  onClick={() => handleEdit(index)}
                  style={{
                    marginRight: "5px",
                    padding: "4px 8px",
                    background: "#1976d2",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  style={{
                    padding: "4px 8px",
                    background: "#d32f2f",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </span>
            </li>
          ))}
          {transactions.length === 0 && <li>No transactions yet</li>}
        </ul>
      </div>
    </div>
  );
}

export default App;
