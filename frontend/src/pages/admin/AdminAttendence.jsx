import { IoIosAdd } from "react-icons/io";
import { useEffect, useMemo, useState } from "react";
import { handlegetAllAttendence } from "../../api/database";
import { usetheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";

export default function AdminAttendence() {
    const getToday = () => {
        const date = new Date();
        const offset = date.getTimezoneOffset();
        return new Date(date.getTime() - offset * 60000)
            .toISOString()
            .split("T")[0];
    };

    const [attendances, setAttendances] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { isDark } = usetheme();
    const navigate = useNavigate();

    // Filters
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [selectedDate, setSelectedDate] = useState(getToday());

    // Pagination
    const [page, setPage] = useState(1);
    const limit = 8;

    // Theme
    const theme = {
        container: isDark
            ? "bg-[#111111] text-white"
            : "bg-white text-gray-900",

        card: isDark
            ? "bg-[#1b1b1b] border-gray-800"
            : "bg-white border-gray-200",

        input: isDark
            ? "bg-[#222222] border-gray-700 text-white placeholder-gray-500"
            : "bg-white border-gray-300 text-gray-900 placeholder-gray-400",

        muted: isDark ? "text-gray-400" : "text-gray-500",

        tableHead: isDark
            ? "bg-[#222222] text-gray-300"
            : "bg-gray-50 text-gray-600",

        tableRow: isDark
            ? "border-gray-800 hover:bg-[#222222]"
            : "border-gray-100 hover:bg-gray-50",

        secondary: isDark
            ? "bg-[#222222] text-gray-300 hover:bg-[#303030]"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200",

        border: isDark ? "border-gray-800" : "border-gray-100",
    };

    // Fetch attendance according to selected date
    useEffect(() => {
        const controller = new AbortController();

        const fetchAttendance = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await handlegetAllAttendence(selectedDate);
                
                if (!response.success) {
                    throw new Error(
                        response.message || "Failed to fetch attendance"
                    );
                }

                setAttendances(
                    response.data
                );

            } catch (error) {
                if (error.name !== "AbortError") {
                    // console.error("Attendance Error:", error);
                    setAttendances([]);
                    setError("Something went wrong");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchAttendance();

        return () => controller.abort();
    }, [selectedDate]);

    // Filter attendance
    const filteredAttendance = useMemo(() => {
        return attendances.filter((item) => {
            const employee = item.employee || {};

            const employeeName =
                `${employee.firstname || ""} ${employee.lastname || ""}`
                    .toLowerCase();

            const email = (employee.email || "").toLowerCase();

            const searchValue = search.toLowerCase();

            const matchesSearch =
                employeeName.includes(searchValue) ||
                email.includes(searchValue);

            const matchesStatus =
                status === "all" || item.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [attendances, search, status]);

    // Summary
    const summary = useMemo(() => ({
        total: filteredAttendance.length,

        present: filteredAttendance.filter(
            item => item.status === "present"
        ).length,

        absent: filteredAttendance.filter(
            item => item.status === "absent"
        ).length,

        halfDay: filteredAttendance.filter(
            item => item.status === "half day"
        ).length,

        leave: filteredAttendance.filter(
            item => item.status === "leave"
        ).length,

    }), [filteredAttendance]);

    // Reset pagination when filters change
    useEffect(() => {
        setPage(1);
    }, [search, status, selectedDate]);

    // Pagination
    const totalPages = Math.ceil(filteredAttendance.length / limit);

    const paginatedAttendance = filteredAttendance.slice(
        (page - 1) * limit,
        page * limit
    );

    // Status styles
    const statusStyle = {
        present: isDark
            ? "bg-green-500/10 text-green-400"
            : "bg-green-100 text-green-700",

        absent: isDark
            ? "bg-red-500/10 text-red-400"
            : "bg-red-100 text-red-700",

        "half day": isDark
            ? "bg-yellow-500/10 text-yellow-400"
            : "bg-yellow-100 text-yellow-700",

        leave: isDark
            ? "bg-blue-500/10 text-blue-400"
            : "bg-blue-100 text-blue-700",
    };

    // Format date
    const formatDate = (value) => {
        if (!value) return "-";

        return new Date(value).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Format time
    const formatTime = (value) => {
        if (!value) return "-";

        return new Date(value).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // Clear filters
    const clearFilters = () => {
        setSearch("");
        setStatus("all");
        setSelectedDate(new Date().toLocaleDateString("en-CA"));
    };

    // Refresh
    const refreshAttendance = () => {
        setSelectedDate(prev => {
            // Trigger a refetch even if the same date is selected
            return prev;
        });

        // Alternative: use the date input to change dates.
        window.location.reload();
    };

    const summaryCards = [
        {
            label: "Total Records",
            value: summary.total,
            icon: "▦",
        },
        {
            label: "Present",
            value: summary.present,
            icon: "✓",
        },
        {
            label: "Absent",
            value: summary.absent,
            icon: "✕",
        },
        {
            label: "Half Day",
            value: summary.halfDay,
            icon: "◷",
        },
        {
            label: "On Leave",
            value: summary.leave,
            icon: "◈",
        },
    ];

    // Loading skeleton
    if (loading) {
        return (
            <div className={`min-h-screen p-4 md:p-7 ${theme.container}`}>
                <div className="animate-pulse space-y-6">

                    <div className="space-y-2">
                        <div className={`h-8 w-56 rounded ${theme.secondary}`} />
                        <div className={`h-4 w-72 rounded ${theme.secondary}`} />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div
                                key={i}
                                className={`h-28 rounded-xl border ${theme.card}`}
                            />
                        ))}
                    </div>

                    <div className={`h-32 rounded-xl ${theme.secondary}`} />

                    <div className={`border rounded-xl p-5 space-y-4 ${theme.card}`}>
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div
                                key={i}
                                className={`h-12 rounded ${theme.secondary}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen p-4 md:p-7 transition-colors ${theme.container}`}>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Employee Attendance
                    </h1>

                    <p className={`text-sm mt-1 ${theme.muted}`}>
                        Monitor and manage employee attendance records.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => window.location.reload()}
                        className={`px-4 py-2.5 rounded-lg text-sm font-medium ${theme.secondary}`}
                    >
                        ↻ Refresh
                    </button>

                    <button 
                        onClick={() => navigate('/admin/attendences/add')}
                        className={`px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-500 text-white cursor-pointer hover:bg-blue-600`}>
                        + Today Attendence
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 mb-7">
                {summaryCards.map((card) => (
                    <div
                        key={card.label}
                        className={`border rounded-xl p-4 ${theme.card}`}
                    >
                        <div className={`text-sm ${theme.muted}`}>
                            {card.label}
                        </div>

                        <div className="flex items-center justify-between mt-3">
                            <h2 className="text-2xl font-bold tabular-nums">
                                {card.value}
                            </h2>

                            <span className={`text-xl ${theme.muted}`}>
                                {card.icon}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className={`border rounded-xl p-4 md:p-5 mb-6 ${theme.card}`}>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold">
                        Filters & Search
                    </h2>

                    <button
                        onClick={clearFilters}
                        className="text-sm underline text-gray-500 hover:text-gray-900 dark:hover:text-white"
                    >
                        Clear all
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

                    {/* Employee Search */}
                    <input
                        type="text"
                        placeholder="Search employee name or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className={`border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gray-400 ${theme.input}`}
                    />

                    {/* Status Filter */}
                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        className={`border rounded-lg px-3 py-2.5 text-sm outline-none ${theme.input}`}
                    >
                        <option value="all">All Status</option>
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="half day">Half Day</option>
                        <option value="leave">Leave</option>
                    </select>

                    {/* Date Search */}
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        className={`border rounded-lg px-3 py-2.5 text-sm outline-none ${theme.input}`}
                    />
                </div>
            </div>

            {/* Attendance Table */}
            <div className={`border rounded-xl overflow-hidden ${theme.card}`}>

                <div className="p-4 md:p-5 flex flex-wrap justify-between items-center gap-2">
                    <div>
                        <h2 className="font-semibold">
                            Attendance Records
                        </h2>

                        <p className={`text-xs mt-1 ${theme.muted}`}>
                            {formatDate(selectedDate)} · Showing{" "}
                            {paginatedAttendance.length} of{" "}
                            {filteredAttendance.length} records
                        </p>
                    </div>
                </div>

                {error && (
                    <div className={`mx-5 mb-4 p-3 rounded-lg text-sm ${isDark
                        ? "bg-red-500/10 text-red-400"
                        : "bg-red-50 text-red-600"
                        }`}>
                        {error}
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left whitespace-nowrap">

                        <thead className={theme.tableHead}>
                            <tr>
                                <th className="px-5 py-4 font-semibold">#</th>
                                <th className="px-5 py-4 font-semibold">Employee</th>
                                <th className="px-5 py-4 font-semibold">Email</th>
                                <th className="px-5 py-4 font-semibold">Attendance Date</th>
                                <th className="px-5 py-4 font-semibold">Status</th>
                                <th className="px-5 py-4 font-semibold">Recorded At</th>
                            </tr>
                        </thead>

                        <tbody>
                            {paginatedAttendance.length > 0 ? (
                                paginatedAttendance.map((item, index) => {
                                    const employee = item.employee || {};

                                    const fullName = [
                                        employee.name
                                    ].filter(Boolean).join(" ") || "Unknown Employee";

                                    return (
                                        <tr
                                            key={item._id}
                                            className={`border-t ${theme.tableRow}`}
                                        >
                                            <td className={`px-5 py-4 ${theme.muted}`}>
                                                {(page - 1) * limit + index + 1}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold uppercase ${theme.secondary}`}>
                                                        {fullName.charAt(0)}
                                                    </div>

                                                    <span className="font-medium">
                                                        {fullName}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className={`px-5 py-4 ${theme.muted}`}>
                                                {employee.email || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {formatDate(item.date)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${statusStyle[item.status] || theme.secondary}`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td className={`px-5 py-4 ${theme.muted}`}>
                                                {formatTime(item.createdAt)}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className={`text-center py-14 ${theme.muted}`}
                                    >
                                        <div className="text-3xl mb-2">
                                            ▦
                                        </div>

                                        <p className="font-medium">
                                            No attendance records found
                                        </p>

                                        <p className="text-xs mt-1">
                                            Try changing your date or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {filteredAttendance.length > 0 && (
                    <div className={`border-t p-4 flex flex-wrap items-center justify-between gap-3 ${theme.border}`}>

                        <p className={`text-sm ${theme.muted}`}>
                            Page {page} of {totalPages}
                        </p>

                        <div className="flex gap-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(p => p - 1)}
                                className={`px-4 py-2 rounded-lg text-sm disabled:opacity-30 ${theme.secondary}`}
                            >
                                Previous
                            </button>

                            <button
                                disabled={page >= totalPages}
                                onClick={() => setPage(p => p + 1)}
                                className={`px-4 py-2 rounded-lg text-sm disabled:opacity-30 ${theme.secondary}`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
