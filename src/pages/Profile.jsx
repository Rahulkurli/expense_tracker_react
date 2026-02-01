import { useEffect, useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");

  /* Load user & transactions */
  useEffect(() => {
    const storedUserRaw = localStorage.getItem("authUser");

    if (!storedUserRaw) {
      // user not logged in → go to login
      navigate("/login", { replace: true });
      return;
    }

    const storedUser = JSON.parse(storedUserRaw);
    const storedTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];

    setUser(storedUser);
    setName(storedUser.name || "");
    setTransactions(storedTransactions);
  }, [navigate]);

  /* Stats */
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  /* Save profile */
  const handleSave = () => {
    const updatedUser = { ...user, name };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
  };

  /* Logout */
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 px-4 pt-6 pb-24">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg p-6 text-center mb-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-indigo-600 flex items-center justify-center text-white mb-3">
            <User size={36} />
          </div>

          {!editing ? (
            <>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>

              <button
                onClick={() => setEditing(true)}
                className="mt-3 text-indigo-600 text-sm font-medium"
              >
                Edit Profile
              </button>
            </>
          ) : (
            <>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-2 px-4 py-2 border rounded-lg text-center"
                placeholder="Your name"
              />
              <div className="flex gap-3 mt-3 justify-center">
                <button
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
                >
                  Save
                </button>
              </div>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Income</p>
            <p className="text-lg font-semibold text-green-600">₹{income}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Expense</p>
            <p className="text-lg font-semibold text-red-500">₹{expense}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Balance</p>
            <p className="text-lg font-semibold text-indigo-600">₹{balance}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <p className="text-sm text-gray-500">Transactions</p>
            <p className="text-lg font-semibold">{transactions.length}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500 text-white font-semibold shadow-lg hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );
};

export default Profile;
