
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IoMoon, IoSunny } from "react-icons/io5";
import {
    FaBell,
    FaChevronDown,
    FaSignOutAlt,
    FaUserCircle
} from "react-icons/fa";
import { usetheme } from "../context/ThemeContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { isDark, changeTheme } = usetheme();
    const location = useLocation();
    const navigate = useNavigate();

    const pageName = location.pathname
        .split("/")
        .filter(Boolean)
        .pop()
        ?.replace(/-/g, " ");

    const title = pageName
        ? pageName.charAt(0).toUpperCase() + pageName.slice(1)
        : "Dashboard";

    return (
        <header className={`sticky top-0 z-30 flex h-20 items-center justify-between border-b px-5 md:px-8 transition-colors duration-300 ${
            isDark
                ? "bg-gray-950 border-gray-800"
                : "bg-white border-gray-200"
        }`}>

            {/* Left Section */}
            <div>
                <h2 className={`text-xl font-bold tracking-tight ${
                    isDark ? "text-white" : "text-gray-950"
                }`}>
                    {title}
                </h2>

                <p className="mt-0.5 text-xs text-gray-400">
                    Welcome back! Here's your workspace.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 md:gap-5">

                {/* Theme Toggle */}
                <button
                    onClick={changeTheme}
                    title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                        isDark
                            ? "border-gray-700 bg-gray-900 text-yellow-400 hover:bg-gray-800"
                            : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                >
                    {isDark
                        ? <IoSunny size={19} />
                        : <IoMoon size={19} />
                    }
                </button>

                {/* Notification */}
                <button
                    className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                        isDark
                            ? "border-gray-700 text-gray-300 hover:bg-gray-800"
                            : "border-gray-200 text-gray-600 hover:bg-gray-100"
                    }`}
                    title="Notifications"
                >
                    <FaBell size={15} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                {/* Divider */}
                <div className={`hidden h-9 w-px md:block ${
                    isDark ? "bg-gray-700" : "bg-gray-200"
                }`} />

                {/* User Profile */}
                <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        isDark
                            ? "bg-gray-800 text-white"
                            : "bg-gray-100 text-gray-800"
                    }`}>
                        <FaUserCircle size={23} />
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className={`max-w-32 truncate text-sm font-semibold ${
                            isDark ? "text-white" : "text-gray-900"
                        }`}>
                            {user?.name || "User"}
                        </p>

                        <p className="text-xs capitalize text-gray-400">
                            {user?.role || "Employee"}
                        </p>
                    </div>
                </div>

                {/* Logout */}
                <button
                    onClick={() => logout()}
                    title="Logout"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50 hover:text-red-600"
                >
                    <FaSignOutAlt size={16} />
                </button>

            </div>
        </header>
    );
};

export default Navbar;
