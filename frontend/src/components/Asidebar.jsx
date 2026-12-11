
import { NavLink } from "react-router-dom";
import {
    FaBuilding,
    FaCalendar,
    FaMoneyBillWave,
    FaTachometerAlt,
    FaUsers,
    FaBullhorn,
    FaClipboardList,
    FaUser,
    FaSignOutAlt,
    FaBriefcase,
    FaRegCalendarAlt 
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import { usetheme } from "../context/ThemeContext";

const AdminNavLinks = [
    { icon: FaTachometerAlt, link: "/admin/dashboard", name: "Dashboard" },
    { icon: FaUsers, link: "/admin/employees", name: "Employees" },
    { icon: FaBuilding, link: "/admin/departments", name: "Departments" },
    { icon: FaCalendar, link: "/admin/leaves", name: "Leave Management" },
    { icon: FaMoneyBillWave, link: "/admin/salary", name: "Payroll" },
    { icon: FaBullhorn, link: "/admin/notices", name: "Notices" },
    { icon: FaClipboardList, link: "/admin/complaints", name: "Complaints" },
    { icon: FaRegCalendarAlt , link: "/admin/attendences", name: "Attendences" },
    { icon: FaUser, link: "/admin/profile", name: "My Profile" },
];

const EmployeeNavLinks = [
    { icon: FaTachometerAlt, link: "/employee/dashboard", name: "Dashboard" },
    { icon: FaCalendar, link: "/employee/leaves", name: "My Leaves" },
    { icon: FaMoneyBillWave, link: "/employee/salary", name: "My Salary" },
    { icon: FaBullhorn, link: "/employee/notices", name: "Notices" },
    { icon: FaClipboardList, link: "/employee/complaints", name: "Complaints" },
    { icon: FaUser, link: "/employee/profile", name: "My Profile" },
];

export default function Asidebar() {
    const { user, logout } = useAuth();
    const { isDark } = usetheme();

    const navLinks =
        user?.role === "employee" ? EmployeeNavLinks : AdminNavLinks;

    const theme = {
        sidebar: isDark
            ? "bg-gray-950 border-gray-800 text-gray-300"
            : "bg-white border-gray-200 text-gray-600",

        header: isDark
            ? "border-gray-800"
            : "border-gray-100",

        inactive: isDark
            ? "hover:bg-white/5 hover:text-white"
            : "hover:bg-gray-100 hover:text-gray-950",

        active: "bg-black text-white shadow-lg shadow-black/10",

        profile: isDark
            ? "bg-gray-900 border-gray-800"
            : "bg-gray-50 border-gray-200",
    };

    return (
        <aside className={`fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r transition-colors duration-300 ${theme.sidebar}`}>

            {/* Logo */}
            <div className={`flex h-20 shrink-0 items-center gap-3 border-b px-6 ${theme.header}`}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
                    <FaBriefcase size={19} />
                </div>

                <div>
                    <h2 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-gray-950"}`}>
                        Employee MS
                    </h2>
                    <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                        Management System
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-7">

                <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                    Main Menu
                </p>

                <nav className="space-y-1.5">
                    {navLinks.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.link}
                                to={link.link}
                                end
                                className={({ isActive }) => `
                                    group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium
                                    transition-all duration-200
                                    ${isActive
                                        ? theme.active
                                        : theme.inactive
                                    }
                                `}
                            >
                                <Icon className="shrink-0 text-[17px] transition-transform duration-200 group-hover:scale-110" />

                                <span>{link.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom Profile */}
            <div className={`shrink-0 border-t p-4 ${theme.header}`}>

                <div className={`mb-3 flex items-center gap-3 rounded-xl border p-3 ${theme.profile}`}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h4 className={`truncate text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                            {user?.name || "User"}
                        </h4>

                        <p className="text-xs capitalize text-gray-400">
                            {user?.role || "Employee"}
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => {
                        logout()
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition ${isDark ? "hover:bg-red-500/10" : "hover:bg-red-50"}`}
                >
                    <FaSignOutAlt />
                    Logout
                </button>

                <p className="mt-4 text-center text-[10px] text-gray-400">
                    © 2026 Employee MS
                </p>
            </div>

        </aside>
    );
}
