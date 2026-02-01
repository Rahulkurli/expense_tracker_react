import { NavLink, useNavigate } from "react-router-dom";
import { CgLoadbarSound, CgProfile } from "react-icons/cg";
import { IoHome, IoAdd } from "react-icons/io5";
import { WiTime4 } from "react-icons/wi";

const Navbar = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300
     ${
       isActive
         ? "text-blue-600 bg-blue-50 scale-105"
         : "text-gray-500 hover:text-blue-500"
     }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-3 mb-3 bg-white/90 backdrop-blur-xl border rounded-2xl shadow-xl">
        <ul className="flex justify-between items-center h-16 px-2 relative">
          {/* Home */}
          <li>
            <NavLink to="/" className={linkClass} end>
              <IoHome size={22} />
              <span className="text-xs">Home</span>
            </NavLink>
          </li>

          {/* History */}
          <li>
            <NavLink to="/history" className={linkClass}>
              <WiTime4 size={24} />
              <span className="text-xs">History</span>
            </NavLink>
          </li>

          {/* 👻 Spacer for center button */}
          <li className="w-14" />

          {/* Stats */}
          <li>
            <NavLink to="/stats" className={linkClass}>
              <CgLoadbarSound size={22} />
              <span className="text-xs">Stats</span>
            </NavLink>
          </li>

          {/* Profile */}
          <li>
            <NavLink to="/profile" className={linkClass}>
              <CgProfile size={22} />
              <span className="text-xs">Profile</span>
            </NavLink>
          </li>

          {/* Floating Add Button */}
          <li className="absolute -top-7 left-1/2 -translate-x-1/2">
            <button
              onClick={() => navigate("/add")}
              className="bg-linear-to-br from-blue-500 to-blue-700 
                         text-white p-5 rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.6)]
                         hover:scale-110 active:scale-95 transition-all"
            >
              <IoAdd size={28} />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
