import { useState, useEffect } from "react";

const cats = ["🏨 Hotel", "✈️ Flight", "🍽️ Food", "🚗 Transport", "🎡 Activities", "🛍️ Shopping", "📦 Other"];

function Budget() {
  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem("budget")) || 50000;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ name: "", cat: cats[0], amount: "" });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("budget", budget);
  }, [budget]);

  const spent = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const left = budget - spent;
  const percent = Math.min((spent / budget) * 100, 100).toFixed(0);

  const addExpense = () => {
    if (!form.name.trim() || !form.amount) return;
    setExpenses([...expenses, { id: Date.now(), ...form, amount: Number(form.amount) }]);
    setForm({ name: "", cat: cats[0], amount: "" });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      <h2 className="text-2xl font-bold text-slate-800 mb-1">Budget Planner</h2>
      <p className="text-gray-400 text-sm mb-6">Keep track of all your travel expenses</p>

      <div className="bg-white rounded-xl px-5 py-4 shadow-sm flex items-center gap-3 mb-5">
        <label className="font-semibold text-slate-800 whitespace-nowrap">Total Budget (₹):</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-gray-400 text-xs mb-1">Total Budget</p>
          <h3 className="text-lg font-bold text-slate-800">₹{budget.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-gray-400 text-xs mb-1">Spent</p>
          <h3 className="text-lg font-bold text-orange-400">₹{spent.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <p className="text-gray-400 text-xs mb-1">Remaining</p>
          <h3 className={`text-lg font-bold ${left < 0 ? "text-red-500" : "text-green-500"}`}>
            ₹{left.toLocaleString()}
          </h3>
        </div>
      </div>

      <div className="bg-white rounded-xl px-5 py-4 shadow-sm mb-5">
        <div className="flex justify-between text-sm font-semibold text-slate-800 mb-2">
          <span>Budget Used</span>
          <span>{percent}%</span>
        </div>
        <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${percent}%`,
              backgroundColor: percent >= 90 ? "#ef4444" : percent >= 70 ? "#f39c12" : "#22c55e"
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm mb-5">
        <h3 className="font-bold text-slate-800 mb-4">Add Expense</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            type="text"
            placeholder="Expense name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
          />
          <select
            value={form.cat}
            onChange={(e) => setForm({ ...form, cat: e.target.value })}
            className="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
          >
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input
            type="number"
            placeholder="Amount ₹"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && addExpense()}
            className="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-700"
          />
          <button
            onClick={addExpense}
            className="bg-slate-800 text-white rounded-lg px-4 py-2 text-sm font-bold cursor-pointer hover:bg-slate-900"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4">All Expenses</h3>
        {expenses.length === 0 && (
          <p className="text-gray-400 text-sm italic">No expenses added yet.</p>
        )}
        <ul>
          {expenses.map((e) => (
            <li key={e.id} className="flex items-center gap-3 py-3 border-b border-gray-100 text-sm">
              <span className="text-xs text-gray-500 min-w-24">{e.cat}</span>
              <span className="flex-1 text-slate-800">{e.name}</span>
              <span className="font-bold text-slate-800">₹{Number(e.amount).toLocaleString()}</span>
              <button
                onClick={() => deleteExpense(e.id)}
                className="text-gray-300 hover:text-red-400 cursor-pointer text-xs ml-1"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
        {expenses.length > 0 && (
          <div className="flex justify-between pt-3 font-bold text-slate-800 text-sm">
            <span>Total Spent</span>
            <span>₹{spent.toLocaleString()}</span>
          </div>
        )}
      </div>

    </div>
  );
}

export default Budget;