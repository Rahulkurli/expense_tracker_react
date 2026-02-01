import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      <Outlet /> {/* 🔥 THIS IS THE FIX */}
      <Navbar />
    </div>
  );
};

export default DashboardLayout;
