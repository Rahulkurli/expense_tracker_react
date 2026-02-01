import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const categories = [
  { label: "Food", emoji: "🍔" },
  { label: "Travel", emoji: "🚕" },
  { label: "Shopping", emoji: "🛍️" },
  { label: "Rent", emoji: "🏠" },
  { label: "Other", emoji: "📦" },
];

const AddTransaction = () => {
  const navigate = useNavigate();

  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food");
  const [loading, setLoading] = useState(false);

  const amountRef = useRef(null);
  const touchStartX = useRef(0);

  /* Auto-focus amount */
  useEffect(() => {
    amountRef.current?.focus();
  }, []);

  /* Swipe handling */
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 60) setType("income");
    if (diff < -60) setType("expense");
  };

  const isIncome = type === "income";

  /* Submit */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !title) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    transactions.unshift({
      id: Date.now(),
      type,
      title,
      amount: Number(amount),
      category,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    toast.success("Transaction added ✨");

    // reset form
    setAmount("");
    setTitle("");
    setCategory("Food");

    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 700);
  };

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`fixed left-0 right-0 bottom-0 overflow-hidden rounded-t-2xl
    ${
      isIncome
        ? "bg-gradient-to-br from-emerald-500 to-teal-600"
        : "bg-gradient-to-br from-rose-400 to-rose-600"
    }`}
      style={{ top: "64px" }} // ⬅️ height of your header
    >
      <form onSubmit={handleSubmit} className="w-full max-w-md px-4 pt-8">
        {/* Top handle (mobile UX detail) */}
        <div className="flex justify-center mb-3">
          <div className="w-12 h-1.5 bg-white/40 rounded-full"></div>
        </div>

        <h3 className="text-2xl font-semibold text-center text-white mb-6">
          Add {isIncome ? "Income" : "Expense"}
        </h3>

        {/* Toggle */}
        <div className="flex bg-white/20 rounded-2xl p-1 mb-6">
          <button
            type="button"
            onClick={() => setType("income")}
            className={`flex-1 py-2 rounded-xl font-medium transition ${
              isIncome ? "bg-white text-emerald-600" : "text-white/70"
            }`}
          >
            Income
          </button>
          <button
            type="button"
            onClick={() => setType("expense")}
            className={`flex-1 py-2 rounded-xl font-medium transition ${
              !isIncome ? "bg-white text-rose-600" : "text-white/70"
            }`}
          >
            Expense
          </button>
        </div>

        {/* Amount */}
        <input
          ref={amountRef}
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="₹0"
          className="w-full text-center text-4xl font-bold bg-transparent
                 border-b border-white/40 focus:outline-none
                 placeholder-white/50 mb-6 text-white"
        />

        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Salary, Food, Rent..."
          className="w-full p-4 rounded-2xl bg-white/95
                 text-gray-800 mb-4 focus:outline-none"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-4 rounded-2xl bg-white/95
                 text-gray-800 mb-8"
        >
          {categories.map((c) => (
            <option key={c.label} value={c.label}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-2xl text-lg font-semibold transition
        ${
          loading
            ? "bg-black/40 cursor-not-allowed"
            : "bg-black/80 hover:bg-black"
        } text-white`}
        >
          {loading ? "Saving..." : "Add Transaction"}
        </button>

        <p className="text-xs text-center mt-4 text-white/70">
          Swipe left / right to switch Income & Expense
        </p>
      </form>
    </section>
  );
};

export default AddTransaction;
