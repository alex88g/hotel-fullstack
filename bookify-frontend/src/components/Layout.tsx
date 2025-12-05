import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiBook,
  FiGrid,
  FiLayout,
} from "react-icons/fi";

export const Layout = ({ children }: any) => {
  const path = useLocation().pathname;
  const active = (p: string) => path === p;

  // Base styling
  const linkBase =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-[18px] font-medium transition-all";

  // ACTIVE LINK (selected)
  const activeStyle =
  "bg-airbnb-red/10 text-airbnb-red font-semibold shadow-inner";


  // INACTIVE LINK
  const inactiveStyle =
    "text-gray-300 hover:bg-[#ffffff22] hover:text-white hover:pl-6";

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside
        className="
          w-72 bg-[#222222] text-white flex flex-col
          px-6 py-10 gap-10
          shadow-xl shadow-black/20
        "
      >
        <h1 className="text-4xl font-extrabold tracking-tight text-airbnb-red">
          Bookify
        </h1>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2">

          <Link
            to="/"
            className={`${linkBase} ${
              active("/") ? activeStyle : inactiveStyle
            }`}
          >
            <FiLayout size={22} /> Dashboard
          </Link>

          <Link
            to="/hotels"
            className={`${linkBase} ${
              active("/hotels") ? activeStyle : inactiveStyle
            }`}
          >
            <FiHome size={22} /> Hotels
          </Link>

          <Link
            to="/rooms"
            className={`${linkBase} ${
              active("/rooms") ? activeStyle : inactiveStyle
            }`}
          >
            <FiGrid size={22} /> Rooms
          </Link>

          <Link
            to="/customers"
            className={`${linkBase} ${
              active("/customers") ? activeStyle : inactiveStyle
            }`}
          >
            <FiUsers size={22} /> Customers
          </Link>

          <Link
            to="/bookings"
            className={`${linkBase} ${
              active("/bookings") ? activeStyle : inactiveStyle
            }`}
          >
            <FiBook size={22} /> Bookings
          </Link>

          <Link
            to="/wizard"
            className={`${linkBase} ${
              active("/wizard") ? activeStyle : inactiveStyle
            }`}
          >
            <FiBook size={22} /> Booking Wizard
          </Link>
        </nav>

        <div className="mt-auto text-gray-400 text-sm">
          © {new Date().getFullYear()} Bookify
        </div>
      </aside>

      <main className="flex-1 p-12 animate-fade">
        {children}
      </main>
    </div>
  );
};
