import { useEffect, useMemo, useState } from "react";
import {
    FaMoneyBillWave,
    FaSearch,
    FaCalendarAlt,
    FaEye,
    FaTimes,
    FaWallet,
    FaArrowDown,
    FaArrowUp,
    FaDownload
} from "react-icons/fa";

export default function Salary({ isDark, user }) {
    const [salaries, setSalaries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedSalary, setSelectedSalary] = useState(null);

    const [error, setError] = useState("");

    const theme = {
        card: isDark
            ? "bg-[#181818] border-gray-800"
            : "bg-white border-gray-200",

        text: isDark ? "text-white" : "text-gray-900",

        muted: isDark ? "text-gray-400" : "text-gray-500",

        input: isDark
            ? "bg-[#222] border-gray-700 text-white"
            : "bg-gray-50 border-gray-200 text-gray-900",

        tableHead: isDark
            ? "bg-[#222] text-gray-300"
            : "bg-gray-50 text-gray-600",

        divider: isDark ? "border-gray-800" : "border-gray-100"
    };

    // Fetch salary records
    useEffect(() => {
        fetchSalaries();
    }, []);

    const fetchSalaries = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/salary", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch salaries");
            }

            setSalaries(result.data || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Format Indian currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(Number(amount) || 0);
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatMonth = (month) => {
        if (!month) return "N/A";

        const date = new Date(`${month}-01`);

        return date.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });
    };

    // Filtering
    const filteredSalaries = useMemo(() => {
        return salaries.filter(salary => {
            const employeeName = salary.employee
                ? `${salary.employee.firstname || ""} ${salary.employee.lastname || ""}`
                : "";

            const matchesSearch =
                employeeName.toLowerCase().includes(search.toLowerCase()) ||
                salary.employee?.email?.toLowerCase().includes(search.toLowerCase());

            const matchesMonth =
                !selectedMonth || salary.month === selectedMonth;

            return matchesSearch && matchesMonth;
        });
    }, [salaries, search, selectedMonth]);

    // Summary calculations
    const totalSalary = filteredSalaries.reduce(
        (sum, item) => sum + Number(item.netSalary || 0), 0
    );

    const totalEarnings = filteredSalaries.reduce(
        (sum, item) =>
            sum + Number(item.basicSalary || 0) + Number(item.allowances || 0),
        0
    );

    const totalDeductions = filteredSalaries.reduce(
        (sum, item) => sum + Number(item.deductions || 0), 0
    );

    const paidCount = filteredSalaries.filter(
        item => item.paymentStatus === "Paid"
    ).length;

    const getStatusStyle = (status) => {
        if (status === "Paid") {
            return "bg-green-500/10 text-green-500";
        }

        if (status === "Pending") {
            return "bg-orange-500/10 text-orange-500";
        }

        return "bg-gray-500/10 text-gray-500";
    };

    const summaryCards = [
        {
            title: "Total Net Salary",
            value: formatCurrency(totalSalary),
            icon: <FaWallet />,
            color: "text-blue-500",
            bg: "bg-blue-500/10"
        },
        {
            title: "Total Earnings",
            value: formatCurrency(totalEarnings),
            icon: <FaArrowUp />,
            color: "text-green-500",
            bg: "bg-green-500/10"
        },
        {
            title: "Total Deductions",
            value: formatCurrency(totalDeductions),
            icon: <FaArrowDown />,
            color: "text-red-500",
            bg: "bg-red-500/10"
        },
        {
            title: "Paid Records",
            value: `${paidCount}/${filteredSalaries.length}`,
            icon: <FaMoneyBillWave />,
            color: "text-purple-500",
            bg: "bg-purple-500/10"
        }
    ];

    if (loading) {
        return (
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 animate-pulse">
                {[1, 2, 3, 4].map(item => (
                    <div
                        key={item}
                        className={`h-28 rounded-xl ${isDark ? "bg-gray-800" : "bg-gray-200"}`}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className={`text-2xl font-bold ${theme.text}`}>
                        Salary Overview
                    </h2>

                    <p className={`text-sm mt-1 ${theme.muted}`}>
                        View and manage salary payment records.
                    </p>
                </div>

                <button
                    onClick={fetchSalaries}
                    className={`px-4 py-2.5 rounded-lg border text-sm font-semibold ${theme.card} ${theme.text}`}
                >
                    Refresh Records
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {summaryCards.map((item, index) => (
                    <div
                        key={index}
                        className={`p-5 rounded-xl border ${theme.card}`}
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <p className={`text-sm ${theme.muted}`}>
                                    {item.title}
                                </p>

                                <h3 className={`text-xl font-bold mt-2 ${theme.text}`}>
                                    {item.value}
                                </h3>
                            </div>

                            <div className={`p-3 rounded-xl ${item.bg} ${item.color}`}>
                                {item.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className={`p-4 rounded-xl border ${theme.card}`}>
                <div className="grid md:grid-cols-2 gap-4">

                    {user?.role === "admin" && (
                        <div className="relative">
                            <FaSearch className={`absolute left-4 top-1/2 -translate-y-1/2 ${theme.muted}`} />

                            <input
                                type="text"
                                placeholder="Search employee..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className={`w-full pl-11 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${theme.input}`}
                            />
                        </div>
                    )}

                    <div className="relative">
                        <FaCalendarAlt className={`absolute left-4 top-1/2 -translate-y-1/2 ${theme.muted}`} />

                        <input
                            type="month"
                            value={selectedMonth}
                            onChange={e => setSelectedMonth(e.target.value)}
                            className={`w-full pl-11 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${theme.input}`}
                        />
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="p-4 rounded-lg bg-red-500/10 text-red-500 text-sm">
                    {error}
                </div>
            )}

            {/* Salary Table */}
            <div className={`rounded-xl border overflow-hidden ${theme.card}`}>
                <div className="p-5 flex items-center justify-between">
                    <div>
                        <h3 className={`font-bold text-lg ${theme.text}`}>
                            Salary Records
                        </h3>
                        <p className={`text-xs mt-1 ${theme.muted}`}>
                            {filteredSalaries.length} records found
                        </p>
                    </div>

                    <FaMoneyBillWave className="text-blue-500 text-xl" />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className={theme.tableHead}>
                            <tr>
                                {user?.role === "admin" && (
                                    <th className="px-5 py-4">Employee</th>
                                )}
                                <th className="px-5 py-4">Month</th>
                                <th className="px-5 py-4">Basic Salary</th>
                                <th className="px-5 py-4">Allowances</th>
                                <th className="px-5 py-4">Deductions</th>
                                <th className="px-5 py-4">Net Salary</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredSalaries.map(salary => (
                                <tr
                                    key={salary._id}
                                    className={`border-t ${theme.divider} hover:${isDark ? "bg-gray-800/40" : "bg-gray-50"}`}
                                >
                                    {user?.role === "admin" && (
                                        <td className="px-5 py-4">
                                            <p className={`font-semibold ${theme.text}`}>
                                                {salary.employee?.firstname} {salary.employee?.lastname}
                                            </p>
                                            <p className={`text-xs mt-1 ${theme.muted}`}>
                                                {salary.employee?.email}
                                            </p>
                                        </td>
                                    )}

                                    <td className={`px-5 py-4 ${theme.text}`}>
                                        {formatMonth(salary.month)}
                                    </td>

                                    <td className={`px-5 py-4 ${theme.text}`}>
                                        {formatCurrency(salary.basicSalary)}
                                    </td>

                                    <td className="px-5 py-4 text-green-500">
                                        {formatCurrency(salary.allowances)}
                                    </td>

                                    <td className="px-5 py-4 text-red-500">
                                        {formatCurrency(salary.deductions)}
                                    </td>

                                    <td className={`px-5 py-4 font-bold ${theme.text}`}>
                                        {formatCurrency(salary.netSalary)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(salary.paymentStatus)}`}>
                                            {salary.paymentStatus}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => setSelectedSalary(salary)}
                                            className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white transition"
                                            title="View salary details"
                                        >
                                            <FaEye />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredSalaries.length === 0 && (
                    <div className={`p-12 text-center ${theme.muted}`}>
                        <FaMoneyBillWave className="text-4xl mx-auto mb-3 opacity-40" />
                        <p className="font-semibold">No salary records found</p>
                        <p className="text-sm mt-1">
                            Salary records will appear here once available.
                        </p>
                    </div>
                )}
            </div>

            {/* Salary Details Modal */}
            {selectedSalary && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
                    onClick={() => setSelectedSalary(null)}
                >
                    <div
                        className={`w-full max-w-lg rounded-2xl p-6 shadow-2xl ${isDark ? "bg-[#181818] text-white" : "bg-white text-gray-900"}`}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-bold">
                                    Salary Details
                                </h3>
                                <p className={`text-sm mt-1 ${theme.muted}`}>
                                    {formatMonth(selectedSalary.month)}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedSalary(null)}
                                className="p-2 rounded-lg hover:bg-gray-500/10"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {user?.role === "admin" && (
                            <div className={`p-4 rounded-xl mb-4 ${isDark ? "bg-[#222]" : "bg-gray-50"}`}>
                                <p className={`text-xs ${theme.muted}`}>
                                    Employee
                                </p>
                                <p className="font-semibold mt-1">
                                    {selectedSalary.employee?.firstname} {selectedSalary.employee?.lastname}
                                </p>
                                <p className={`text-sm ${theme.muted}`}>
                                    {selectedSalary.employee?.email}
                                </p>
                            </div>
                        )}

                        <div className="space-y-4">
                            {[
                                ["Basic Salary", selectedSalary.basicSalary],
                                ["Allowances", selectedSalary.allowances],
                                ["Deductions", -Number(selectedSalary.deductions || 0)]
                            ].map(([label, value]) => (
                                <div key={label} className="flex justify-between text-sm">
                                    <span className={theme.muted}>{label}</span>
                                    <span className="font-semibold">
                                        {formatCurrency(value)}
                                    </span>
                                </div>
                            ))}

                            <div className={`border-t pt-4 flex justify-between ${theme.divider}`}>
                                <span className="font-bold">Net Salary</span>
                                <span className="font-bold text-green-500 text-lg">
                                    {formatCurrency(selectedSalary.netSalary)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className={theme.muted}>Payment Status</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(selectedSalary.paymentStatus)}`}>
                                    {selectedSalary.paymentStatus}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className={theme.muted}>Payment Date</span>
                                <span>{formatDate(selectedSalary.paymentDate)}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setSelectedSalary(null)}
                            className="w-full mt-7 py-3 rounded-lg bg-gray-800 hover:bg-black text-white font-semibold"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
