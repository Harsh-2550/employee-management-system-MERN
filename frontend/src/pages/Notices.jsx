import { useEffect, useMemo, useState } from "react";
import {
    FaBullhorn,
    FaSearch,
    FaCalendarAlt,
    FaUser,
    FaTimes,
    FaEye,
    FaFilter
} from "react-icons/fa";
import { usetheme } from '../context/ThemeContext';
import { handleGetAllNotices } from "../api/database";
import { Link } from "react-router-dom";

export default function Notice() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [selectedNotice, setSelectedNotice] = useState(null);
    const { isDark } = usetheme();

    const categories = ["All", "High", "Medium", "Low"];

    const theme = {
        card: isDark
            ? "bg-[#181818] border-gray-800"
            : "bg-white border-gray-200",
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-400" : "text-gray-500",
        input: isDark
            ? "bg-[#222] border-gray-700 text-white"
            : "bg-gray-50 border-gray-200 text-gray-900",
    };

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            setLoading(true);

            const response = await handleGetAllNotices();

            if (!response.success) {
                throw new Error(response.message || "Unable to fetch notices");
            }

            setNotices(response.data || []);
        } catch (error) {
            console.error("Notice fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredNotices = useMemo(() => {
        return notices.filter(notice => {
            const matchesSearch =
                notice.title?.toLowerCase().includes(search.toLowerCase()) ||
                notice.description?.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || notice.priority === category;

            return matchesSearch && matchesCategory;
        });
    }, [notices, search, category]);

    const getPriorityStyle = (priority) => {
        const styles = {
            High: "bg-red-500/10 text-red-500",
            Medium: "bg-orange-500/10 text-orange-500",
            Low: "bg-green-500/10 text-green-500"
        };

        return styles[priority] || "bg-gray-500/10 text-gray-500";
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3].map(item => (
                    <div
                        key={item}
                        className={`h-52 rounded-xl animate-pulse ${isDark ? "bg-gray-800" : "bg-gray-200"}`}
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
                        Notice Board
                    </h2>
                    <p className={`text-sm mt-1 ${theme.muted}`}>
                        Stay updated with the latest company announcements.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-lg border ${theme.card} ${theme.text} flex items-center gap-4`}>
                        <FaBullhorn className="inline mr-2 text-blue-500" />
                        {notices.length} Total Notices
                    </div>

                    <Link
                        to="/admin/notices/add"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                        <span className="text-lg leading-none">+</span>
                        Add Notice
                    </Link>
                </div>
            </div>

            {/* Search and Filter */}
            <div className={`p-4 rounded-xl border ${theme.card}`}>
                <div className="flex flex-col md:flex-row gap-3">

                    <div className="relative flex-1">
                        <FaSearch className={`absolute left-4 top-1/2 -translate-y-1/2 ${theme.muted}`} />

                        <input
                            type="text"
                            placeholder="Search notices..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className={`w-full pl-11 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${theme.input}`}
                        />
                    </div>

                    <div className="relative md:w-52">
                        <FaFilter className={`absolute left-4 top-1/2 -translate-y-1/2 ${theme.muted}`} />

                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className={`w-full pl-11 pr-4 py-3 rounded-lg border outline-none ${theme.input}`}
                        >
                            {categories.map(item => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All Categories" : item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Notice Cards */}
            {filteredNotices.length === 0 ? (
                <div className={`p-12 text-center rounded-xl border ${theme.card}`}>
                    <FaBullhorn className={`text-4xl mx-auto mb-4 ${theme.muted}`} />
                    <h3 className={`font-semibold ${theme.text}`}>
                        No Notices Found
                    </h3>
                    <p className={`text-sm mt-2 ${theme.muted}`}>
                        There are no notices matching your search.
                    </p>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filteredNotices.map(notice => (
                        <div
                            key={notice._id}
                            className={`rounded-xl border p-5 flex flex-col hover:shadow-lg transition ${theme.card}`}
                        >
                            <div className="flex justify-between items-start gap-3 mb-4">
                                {/* <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500">
                                    {notice.category || "General"}
                                </span> */}

                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityStyle(notice.priority)}`}>
                                    {notice.priority || "Normal"}
                                </span>
                            </div>

                            <h3 className={`font-bold text-lg mb-2 ${theme.text}`}>
                                {notice.title}
                            </h3>

                            <p className={`text-sm leading-6 line-clamp-3 flex-1 ${theme.muted}`}>
                                {notice.description}
                            </p>

                            <div className={`border-t mt-5 pt-4 space-y-3 ${isDark ? "border-gray-800" : "border-gray-100"}`}>
                                <div className={`flex items-center gap-2 text-xs ${theme.muted}`}>
                                    <FaCalendarAlt />
                                    Published: {formatDate(notice.createdAt)}
                                </div>

                                <div className={`flex items-center gap-2 text-xs ${theme.muted}`}>
                                    <FaUser />
                                    {notice.createdBy?.firstname || notice.createdBy?.name || "Administration"}
                                </div>

                                <button
                                    onClick={() => setSelectedNotice(notice)}
                                    className="w-full mt-2 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                                >
                                    <FaEye /> View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Notice Details Modal */}
            {selectedNotice && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
                    onClick={() => setSelectedNotice(null)}
                >
                    <div
                        className={`w-full max-w-2xl rounded-2xl p-6 shadow-2xl ${isDark ? "bg-[#181818] text-white" : "bg-white text-gray-900"}`}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-start gap-4 mb-5">
                            <div>
                                <span className="text-xs font-semibold text-blue-500">
                                    {selectedNotice.category || "General"}
                                </span>

                                <h2 className="text-2xl font-bold mt-2">
                                    {selectedNotice.title}
                                </h2>
                            </div>

                            <button
                                onClick={() => setSelectedNotice(null)}
                                className={`p-2 rounded-lg ${isDark ? "hover:bg-gray-800" : "hover:bg-gray-100"}`}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className={`flex flex-wrap gap-4 text-sm mb-5 ${theme.muted}`}>
                            <span>
                                <FaCalendarAlt className="inline mr-2" />
                                {formatDate(selectedNotice.createdAt)}
                            </span>

                            <span>
                                <FaUser className="inline mr-2" />
                                {selectedNotice.createdBy?.firstname || "Administration"}
                            </span>
                        </div>

                        <div className={`rounded-xl p-5 leading-7 whitespace-pre-wrap ${isDark ? "bg-[#222]" : "bg-gray-50"}`}>
                            {selectedNotice.description}
                        </div>

                        {selectedNotice.expiryDate && (
                            <p className={`text-xs mt-4 ${theme.muted}`}>
                                Expires on: {formatDate(selectedNotice.expiryDate)}
                            </p>
                        )}

                        <button
                            onClick={() => setSelectedNotice(null)}
                            className="mt-6 w-full py-3 bg-gray-800 hover:bg-black text-white rounded-lg font-semibold"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
