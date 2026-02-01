import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = [
  "#6366F1",
  "#22C55E",
  "#F97316",
  "#EF4444",
  "#A855F7",
  "#0EA5E9",
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const AnimatedNumber = ({ value }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 500;
    const step = Math.max(1, Math.abs(value) / (duration / 16));

    const counter = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(counter);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [value]);

  return <>{display}</>;
};

const Stats = () => {
  const [transactions, setTransactions] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth());
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  useEffect(() => {
    const filtered = transactions.filter(
      (t) => new Date(t.createdAt).getMonth() === month,
    );

    let inc = 0;
    let exp = 0;
    const categories = {};

    filtered.forEach((t) => {
      if (t.type === "income") inc += t.amount;
      else exp += t.amount;

      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });

    setIncome(inc);
    setExpense(exp);

    setCategoryData(
      Object.entries(categories).map(([name, value]) => ({
        name,
        value,
      })),
    );
  }, [transactions, month]);

  const balance = income - expense;

  const getMonthTotals = (transactions, monthIndex) => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      const tMonth = new Date(t.createdAt).getMonth();
      if (tMonth === monthIndex) {
        if (t.type === "income") income += t.amount;
        else expense += t.amount;
      }
    });

    return {
      income,
      expense,
      balance: income - expense,
    };
  };

  const getPercentageChange = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - previous) / previous) * 100);
  };

  const [comparison, setComparison] = useState(null);

  useEffect(() => {
    const current = getMonthTotals(transactions, month);
    const lastMonth = month === 0 ? 11 : month - 1;

    const previous = getMonthTotals(transactions, lastMonth);

    setComparison({
      income: {
        value: current.income,
        diff: getPercentageChange(current.income, previous.income),
      },
      expense: {
        value: current.expense,
        diff: getPercentageChange(current.expense, previous.expense),
      },
      balance: {
        value: current.balance,
        diff: getPercentageChange(current.balance, previous.balance),
      },
    });
  }, [transactions, month]);

  return (
    <>
      <div className="pt-20 pb-24 px-4 max-w-md mx-auto space-y-6">
        {/* Month Selector */}
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          className="w-full p-3 rounded-xl border bg-white shadow-sm"
        >
          {months.map((m, i) => (
            <option key={i} value={i}>
              {m}
            </option>
          ))}
        </select>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-3xl p-6 shadow-xl">
          <p className="text-sm opacity-80">Net Balance</p>
          <h1 className="text-4xl font-bold mt-1">
            ₹<AnimatedNumber value={balance} />
          </h1>

          <div className="flex justify-between mt-4 text-sm">
            <span>
              Income ₹<AnimatedNumber value={income} />
            </span>
            <span>
              Expense ₹<AnimatedNumber value={expense} />
            </span>
          </div>
        </div>

        {comparison && (
          <div className="bg-white rounded-2xl shadow p-5 space-y-4">
            <h3 className="font-semibold text-gray-700">Monthly Comparison</h3>

            {/* Income */}
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Income</span>
              <span
                className={`font-semibold ${
                  comparison.income.diff >= 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {comparison.income.diff >= 0 ? "▲" : "▼"}{" "}
                {Math.abs(comparison.income.diff)}%
              </span>
            </div>

            {/* Expense */}
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Expense</span>
              <span
                className={`font-semibold ${
                  comparison.expense.diff <= 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {comparison.expense.diff <= 0 ? "▼" : "▲"}{" "}
                {Math.abs(comparison.expense.diff)}%
              </span>
            </div>

            {/* Balance */}
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Balance</span>
              <span
                className={`font-semibold ${
                  comparison.balance.diff >= 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {comparison.balance.diff >= 0 ? "▲" : "▼"}{" "}
                {Math.abs(comparison.balance.diff)}%
              </span>
            </div>

            <p className="text-xs text-gray-400 pt-2">Compared to last month</p>
          </div>
        )}

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Category Split</h3>

          {categoryData.length === 0 ? (
            <p className="text-center text-gray-400 text-sm">
              No data for this month
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-sm text-gray-500">Total Income</p>
            <p className="text-lg font-semibold text-green-600">
              ₹<AnimatedNumber value={income} />
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-sm text-gray-500">Total Expense</p>
            <p className="text-lg font-semibold text-red-500">
              ₹<AnimatedNumber value={expense} />
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Stats;
