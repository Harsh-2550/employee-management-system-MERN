import { Link } from "react-router-dom";
import { FaUsers, FaArrowRight } from "react-icons/fa";

export default function HomePage() {

    return (
        <div className="min-h-screen bg-white text-gray-900">

            {/* Navbar */}
            <nav className="w-full px-6 md:px-16 py-5 flex items-center justify-between border-b border-gray-100">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-lime-600 rounded-xl flex items-center justify-center text-white">
                        <FaUsers size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        Employ<span className="text-lime-600">Flow</span>
                    </span>
                </Link>

                {/* Sign In */}
                <Link
                    to="/login"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-lime-600 transition"
                >
                    Sign In
                    <FaArrowRight size={12} />
                </Link>
            </nav>

            {/* Hero Section */}
            <section className="min-h-[85vh] flex items-center justify-center px-6 py-16">

                <div className="max-w-4xl text-center">

                    <span className="inline-block px-4 py-2 rounded-full bg-lime-50 text-lime-600 text-sm font-semibold mb-7">
                        Smart Employee Management Solution
                    </span>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                        Manage Your Team.
                        <br />
                        <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            Simplify Your Work.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto mt-7 text-gray-500 text-base md:text-lg leading-relaxed">
                        A smarter way to manage employees, track attendance,
                        handle leave requests, manage payroll, and keep your
                        organization running smoothly.
                    </p>

                    <div className="mt-9 flex justify-center">
                        <Link
                            to="/login"
                            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold flex items-center gap-3 hover:bg-blue-700 transition shadow-lg shadow-blue-200 "
                        >
                            Get Started
                            <FaArrowRight size={15} />
                        </Link>
                    </div>

                    <p className="mt-5 text-sm text-gray-400">
                        One platform. Complete workforce management.
                    </p>

                </div>
            </section>

        </div>
    );
};