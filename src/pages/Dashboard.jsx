import React, { useEffect, useState } from "react";
const formatDateTime = (iso) => {
  const date = new Date(iso);

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};
const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);

    let incomeTotal = 0;
    let expenseTotal = 0;

    data.forEach((t) => {
      t.type === "income"
        ? (incomeTotal += t.amount)
        : (expenseTotal += t.amount);
    });

    setIncome(incomeTotal);
    setExpense(expenseTotal);
  }, []);

  const balance = income - expense;

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* Balance Card */}
      <section>
        <div
          className="relative overflow-hidden rounded-3xl p-6 shadow-xl
                        bg-gradient-to-br from-indigo-500 via-blue-600 to-sky-600 text-white"
        >
          <p className="text-sm opacity-80">Total Balance</p>
          <h1 className="text-4xl font-bold mt-2 tracking-tight">₹{balance}</h1>

          {/* Glow */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
        </div>
      </section>

      {/* Income / Expense */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow">
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Income
          </p>
          <h2 className="text-2xl font-semibold text-emerald-600 mt-1">
            ₹{income}
          </h2>
        </div>

        <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow">
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Expenses
          </p>
          <h2 className="text-2xl font-semibold text-rose-600 mt-1">
            ₹{expense}
          </h2>
        </div>
      </section>

      {/* Transactions */}
      <section>
        <h3 className="text-gray-700 font-semibold mb-3">
          Recent Transactions
        </h3>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-6">
            No transactions yet
          </p>
        ) : (
          <div className="space-y-3">
            {transactions.slice(0, 5).map((t) => (
              <div
                key={t.id}
                className="flex justify-between items-center p-4 rounded-2xl
                           bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  {/* Indicator */}
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      t.type === "income" ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                  />

                  <div>
                    <p className="font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-400">
                      {formatDateTime(t.createdAt)}
                    </p>
                  </div>
                </div>

                <p
                  className={`font-semibold text-lg ${
                    t.type === "income" ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
