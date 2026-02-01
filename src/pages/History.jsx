import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { Pencil, Trash2 } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const getDateGroup = (isoDate) => {
  const date = new Date(isoDate);
  const now = new Date();

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfToday.getDate() - 1);

  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfToday.getDate() - startOfToday.getDay());

  if (date >= startOfToday) return "Today";
  if (date >= startOfYesterday) return "Yesterday";
  if (date >= startOfWeek) return "This Week";

  return "Older";
};
const formatTime = (isoDate) => {
  return new Date(isoDate).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const formatDate = (isoDate) => {
  return new Date(isoDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const History = () => {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (transaction) => {
    setEditingTransaction({ ...transaction });
  };

  const handleSaveEdit = () => {
    const updated = transactions.map((t) =>
      t.id === editingTransaction.id ? editingTransaction : t,
    );

    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
    setEditingTransaction(null);
  };
  /* Load data */
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  /* Delete */
  const handleDelete = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  /* Filters */
  const filteredData = transactions.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "All" || t.category === category;

    return matchSearch && matchCategory;
  });

  /* Pagination */
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  /* Group data like PhonePe / GPay */
  const groupedData = paginatedData.reduce((groups, item) => {
    const group = getDateGroup(item.createdAt);
    if (!groups[group]) groups[group] = [];
    groups[group].push(item);
    return groups;
  }, {});

  return (
    <>
      <div className="pb-20 pt-4 px-4 bg-gray-100 min-h-screen">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Transaction History
        </h2>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search by title or category..."
            className="flex-1 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Salary</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-lg">
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-gray-200">
            <table className="min-w-[700px] w-full text-sm">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-  xl">
                <tr>
                  <th className="p-3 text-left">Time</th>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-left">Type</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {Object.keys(groupedData).length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-gray-500">
                      No transactions found
                    </td>
                  </tr>
                )}

                {Object.entries(groupedData).map(([group, items]) => (
                  <React.Fragment key={group}>
                    {/* Group Header */}
                    <tr>
                      <td
                        colSpan="6"
                        className="bg-gray-100 text-gray-700 font-semibold px-2 py-2"
                      >
                        {group}
                      </td>
                    </tr>

                    {/* Group Rows */}
                    {items.map((t) => (
                      <tr
                        key={t.id}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="px-2 text-sm text-gray-500">
                          {group === "Older"
                            ? formatDate(t.createdAt)
                            : formatTime(t.createdAt)}
                        </td>

                        <td className="p-3 font-medium">{t.title}</td>
                        <td className="p-3">{t.category}</td>

                        <td
                          className={`p-3 font-semibold ${
                            t.type === "income"
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          {t.type}
                        </td>

                        <td className="p-3 text-right font-semibold">
                          ₹{t.amount}
                        </td>

                        <td className="p-3 flex justify-center gap-3">
                          <button
                            onClick={() => handleEdit(t)}
                            className="text-indigo-600 hover:scale-110 transition"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="text-red-500 hover:scale-110 transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-lg text-sm ${
                  page === i + 1
                    ? "bg-indigo-600 text-white"
                    : "bg-white border"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* edit model  */}
      {editingTransaction && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[90%] max-w-md p-5 shadow-xl">
            <h3 className="text-lg font-semibold mb-4">Edit Transaction</h3>

            {/* Title */}
            <input
              className="w-full mb-3 px-3 py-2 border rounded-lg"
              value={editingTransaction.title}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  title: e.target.value,
                })
              }
              placeholder="Title"
            />

            {/* Amount */}
            <input
              type="number"
              className="w-full mb-3 px-3 py-2 border rounded-lg"
              value={editingTransaction.amount}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  amount: Number(e.target.value),
                })
              }
              placeholder="Amount"
            />

            {/* Category */}
            <select
              className="w-full mb-3 px-3 py-2 border rounded-lg"
              value={editingTransaction.category}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  category: e.target.value,
                })
              }
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Salary</option>
              <option>Rent</option>
              <option>Other</option>
            </select>

            {/* Type */}
            <div className="flex gap-3 mb-4">
              <button
                className={`flex-1 py-2 rounded-lg ${
                  editingTransaction.type === "income"
                    ? "bg-green-500 text-white"
                    : "border"
                }`}
                onClick={() =>
                  setEditingTransaction({
                    ...editingTransaction,
                    type: "income",
                  })
                }
              >
                Income
              </button>

              <button
                className={`flex-1 py-2 rounded-lg ${
                  editingTransaction.type === "expense"
                    ? "bg-red-500 text-white"
                    : "border"
                }`}
                onClick={() =>
                  setEditingTransaction({
                    ...editingTransaction,
                    type: "expense",
                  })
                }
              >
                Expense
              </button>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingTransaction(null)}
                className="px-4 py-2 rounded-lg border"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default History;
