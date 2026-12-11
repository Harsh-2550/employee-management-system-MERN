import { Outlet } from "react-router-dom";
import Asidebar from "../components/Asidebar";
import Navbar from "../components/Navbar";
import { usetheme } from "../context/ThemeContext";

export default function Layout() {
    const { isDark } = usetheme();

    return (
        <div className={`min-h-screen transition-colors duration-300 ${
            isDark ? "bg-gray-900" : "bg-gray-100"
        }`}>

            {/* Sidebar */}
            <Asidebar />

            {/* Main Layout */}
            <div className="ml-64 flex min-h-screen flex-col">

                {/* Navbar */}
                <Navbar />

                {/* Main Content */}
                <main className="relative flex-1 p-5 md:p-8">

                    <div className="mx-auto w-full max-w-[1600px]">
                        <Outlet />
                    </div>

                </main>

                {/* Footer */}
                <footer className={`border-t px-8 py-4 text-center text-xs ${
                    isDark
                        ? "border-gray-800 text-gray-500"
                        : "border-gray-200 text-gray-400"
                }`}>
                    © 2026 Employee Management System. All rights reserved.
                </footer>

            </div>
        </div>
    );
}
