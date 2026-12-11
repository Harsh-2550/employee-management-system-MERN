
import React, { useEffect, useState } from "react";
import {
    FaSearch,
    FaEye,
    FaFilter,
    FaFileAlt,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaBan,
    FaClipboardList
} from "react-icons/fa";

import { usetheme} from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

// Replace with your actual API function
import { handleGetAllComplaints } from "../api/database";

export default function Complaints() {

    const { isDark } = usetheme();
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const fetchComplaints = async () => {
        try {
            setLoading(true);

            const data = await handleGetAllComplaints();
            setComplaints(data.data || []);

        } catch (error) {
            console.error("Error fetching complaints:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const statusConfig = {
        Pending: {
            icon: <FaClock />,
            light: "bg-yellow-50 text-yellow-700 border-yellow-200",
            dark: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
        },
        Approved: {
            icon: <FaCheckCircle />,
            light: "bg-green-50 text-green-700 border-green-200",
            dark: "bg-green-500/10 text-green-400 border-green-500/20"
        },
        Rejected: {
            icon: <FaTimesCircle />,
            light: "bg-red-50 text-red-700 border-red-200",
            dark: "bg-red-500/10 text-red-400 border-red-500/20"
        },
        Cancelled: {
            icon: <FaBan />,
            light: "bg-gray-100 text-gray-600 border-gray-200",
            dark: "bg-gray-700/50 text-gray-300 border-gray-600"
        }
    };

    const filteredComplaints = complaints.filter((complaint) => {

        const employeeName = complaint.employee?.name || "";
        const title = complaint.title || "";

        const matchesSearch =
            employeeName.toLowerCase().includes(search.toLowerCase()) ||
            title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || complaint.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const stats = [
        {
            title: "Total Complaints",
            value: complaints.length,
            icon: <FaClipboardList />,
            color: "text-gray-500"
        },
        {
            title: "Pending",
            value: complaints.filter(c => c.status === "Pending").length,
            icon: <FaClock />,
            color: "text-yellow-500"
        },
        {
            title: "Approved",
            value: complaints.filter(c => c.status === "Approved").length,
            icon: <FaCheckCircle />,
            color: "text-green-500"
        },
        {
            title: "Rejected",
            value: complaints.filter(c => c.status === "Rejected").length,
            icon: <FaTimesCircle />,
            color: "text-red-500"
        }
    ];

    const card = isDark
        ? "bg-gray-900 border-gray-700"
        : "bg-white border-gray-200";

    const heading = isDark ? "text-white" : "text-gray-900";
    const muted = isDark ? "text-gray-400" : "text-gray-500";

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="space-y-7">

            {/* Header */}
            <div>
                <h1 className={`text-2xl font-bold ${heading}`}>
                    Complaints Management
                </h1>
                <p className={`text-sm mt-1 ${muted}`}>
                    View and manage employee complaints across your organization.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((item, index) => (
                    <div
                        key={index}
                        className={`border rounded-2xl p-5 shadow-sm ${card}`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-medium ${muted}`}>
                                    {item.title}
                                </p>
                                <h2 className={`text-3xl font-bold mt-3 ${heading}`}>
                                    {item.value}
                                </h2>
                            </div>

                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${isDark ? "bg-gray-800" : "bg-gray-100"
                                } ${item.color}`}>
                                {item.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Complaints Table */}
            <div className={`border rounded-2xl shadow-sm overflow-hidden ${card}`}>

                {/* Table Header */}
                <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                    <div>
                        <h3 className={`text-lg font-bold ${heading}`}>
                            All Complaints
                        </h3>
                        <p className={`text-sm mt-1 ${muted}`}>
                            {filteredComplaints.length} complaints found
                        </p>
                    </div>

                    {/* Search and Filter */}
                    <div className="flex flex-col sm:flex-row gap-3">

                        <div className="relative">
                            <FaSearch className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${muted}`} />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search complaints..."
                                className={`w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition ${isDark
                                        ? "bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-white"
                                        : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-black"
                                    }`}
                            />
                        </div>

                        <div className="relative">
                            <FaFilter className={`absolute left-4 top-1/2 -translate-y-1/2 text-xs ${muted}`} />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className={`w-full sm:w-44 pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition appearance-none ${isDark
                                        ? "bg-gray-800 border-gray-700 text-white focus:border-white"
                                        : "bg-gray-50 border-gray-200 text-gray-900 focus:border-black"
                                    }`}
                            >
                                <option value="All">All Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Approved">Approved</option>
                                <option value="Rejected">Rejected</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[850] text-left">

                        <thead>
                            <tr className={`text-xs uppercase tracking-wider border-y ${isDark
                                    ? "bg-gray-800/70 border-gray-700 text-gray-400"
                                    : "bg-gray-50 border-gray-100 text-gray-500"
                                }`}>
                                <th className="px-6 py-4 font-semibold">Employee</th>
                                <th className="px-6 py-4 font-semibold">Complaint</th>
                                <th className="px-6 py-4 font-semibold">Submitted On</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className={`divide-y ${isDark ? "divide-gray-700" : "divide-gray-100"
                            }`}>

                            {loading ? (
                                Array.from({ length: 5 }).map((_, index) => (
                                    <tr key={index}>
                                        {[1, 2, 3, 4, 5].map((item) => (
                                            <td key={item} className="px-6 py-5">
                                                <div className={`h-4 rounded-md animate-pulse ${isDark ? "bg-gray-700" : "bg-gray-200"
                                                    }`} />
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : filteredComplaints.length > 0 ? (
                                filteredComplaints.map((complaint) => {

                                    const status = statusConfig[complaint.status] || statusConfig.Pending;

                                    return (
                                        <tr
                                            key={complaint._id}
                                            className={`transition-colors ${isDark ? "hover:bg-gray-800/60" : "hover:bg-gray-50"
                                                }`}
                                        >

                                            {/* Employee */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">

                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${isDark
                                                            ? "bg-gray-700 text-gray-200"
                                                            : "bg-gray-100 text-gray-700"
                                                        }`}>
                                                        {complaint.employee?.name?.charAt(0)?.toUpperCase() || "U"}
                                                    </div>

                                                    <div>
                                                        <p className={`text-sm font-semibold ${heading}`}>
                                                            {complaint.employee?.name || "Unknown Employee"}
                                                        </p>
                                                        <p className={`text-xs mt-1 ${muted}`}>
                                                            {complaint.employee?.email || "No email"}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            {/* Complaint Title */}
                                            <td className="px-6 py-4">
                                                <p className={`text-sm font-semibold ${heading}`}>
                                                    {complaint.title}
                                                </p>
                                                <p className={`text-xs mt-1 max-w-xs truncate ${muted}`}>
                                                    {complaint.description}
                                                </p>
                                            </td>

                                            {/* Date */}
                                            <td className={`px-6 py-4 text-sm ${muted}`}>
                                                {formatDate(complaint.createdAt)}
                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${isDark ? status.dark : status.light
                                                    }`}>
                                                    {status.icon}
                                                    {complaint.status}
                                                </span>
                                            </td>

                                            {/* Action */}
                                            <td className="px-6 py-4 text-center">
                                                <button
                                                    onClick={() => navigate(`/admin/complaints/${complaint._id}`)}
                                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition ${isDark
                                                            ? "bg-white text-black hover:bg-gray-200"
                                                            : "bg-black text-white hover:bg-gray-800"
                                                        }`}
                                                >
                                                    <FaEye />
                                                    View
                                                </button>
                                            </td>

                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-16 text-center">
                                        <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-2xl mb-4 ${isDark ? "bg-gray-800 text-gray-500" : "bg-gray-100 text-gray-400"
                                            }`}>
                                            <FaFileAlt />
                                        </div>

                                        <h3 className={`font-semibold ${heading}`}>
                                            No complaints found
                                        </h3>
                                        <p className={`text-sm mt-1 ${muted}`}>
                                            Try changing your search or status filter.
                                        </p>
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                {!loading && (
                    <div className={`px-6 py-4 border-t text-sm ${muted} ${isDark ? "border-gray-700" : "border-gray-100"
                        }`}>
                        Showing {filteredComplaints.length} of {complaints.length} complaints
                    </div>
                )}

            </div>
        </div>
    );
}
