import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaArrowRight } from "react-icons/fa";
import { handleDeleteEmployeeLeave, handleGetAllLeaves } from "../api/database";
import { usetheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
// import LeaveRemark from "../components/AdminLeaveRemark";
import {
    FaSearch,
    FaEye,
    FaFilter,
    FaFileAlt,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaBan,
    FaClipboardList,
    FaCalendar
} from "react-icons/fa";

const status = {
    Pending: "bg-blue-100 border-blue-300",
    Approved: "bg-teal-100 border-teal-300",
    Rejected: "bg-red-100 border-red-300",
    Cancelled: "bg-amber-100 border-amber-300"
}

export default function Leaves() {
    const [leaves, setLeaves] = useState([]);
    const [leaLoading, setLeaLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const navigate = useNavigate();
    const { isDark } = usetheme();
    const { user } = useAuth();

    useEffect(() => {
        handleGetAllLeaves()
            .then((response) => {
                if (response.success) {
                    setLeaves(response.data);
                }
            })
            .catch((error) => {
                console.log("Error: ", error);
            })
            .finally(() => {
                setLeaLoading(false);
            });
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

    const muted = isDark ? "text-gray-400" : "text-gray-500";

    const filteredLeaves = leaves.filter((leave) => {

        const employeeName = leave.employee?.name || "";
        const title = leave.leaveType || "";

        const matchesSearch =
            employeeName.toLowerCase().includes(search.toLowerCase()) ||
            title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || leave.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    function handleEdit(id) {
        navigate(`/${user.role}/leaves/add/${id}`);
    }

    function handleDelete(id) {
        handleDeleteEmployeeLeave(id)
            .then(() => console.log("Leave deleted successfully."))
            .catch((error) => console.log("Leave delete failed : ", error));

        setLeaves(leaves.filter(leave => leave.id !== id));
    }

    return (
        <>
            {/* <LeaveRemark /> */}

            {leaLoading ? (
                <div>loading..</div>
            ) : (
                <div className={`overflow-hidden rounded-2xl border shadow-sm ${isDark
                    ? "bg-gray-950 border-gray-800 text-gray-200"
                    : "bg-white border-gray-200 text-gray-800"
                    }`}>

                    {/* Header */}
                    <div className={`flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between md:p-6 ${isDark ? "border-gray-800" : "border-gray-100"
                        }`}>
                        <div>
                            <h3 className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-950"
                                }`}>
                                Manage Leaves
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Manage and review employee leave applications.
                            </p>
                        </div>

                        {
                            user.role != 'admin'
                                ? <Link
                                    to="/admin/leaves/add"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    <span className="text-lg leading-none">+</span>
                                    Add Leave
                                </Link>
                                : ""
                        }
                    </div>

                    {/* Search and Filter */}
                    <div className="flex items-center justify-between px-5 mb-4">

                        <div className="relative">
                            <FaSearch className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${muted}`} />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search leaves..."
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
                            </select>
                        </div>

                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full whitespace-nowrap text-left">

                            <thead>
                                <tr className={`text-xs font-bold uppercase tracking-wider ${isDark
                                    ? "bg-gray-900 text-gray-400"
                                    : "bg-gray-50 text-gray-500"
                                    }`}>
                                    <th className="px-5 py-4">#</th>
                                    <th className="px-5 py-4">Employee</th>
                                    <th className="px-5 py-4">Leave Type</th>
                                    <th className="px-5 py-4">Duration</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {filteredLeaves.map((leave, index) => (
                                    <tr
                                        key={leave._id}
                                        className={`border-b transition-colors ${isDark
                                            ? "border-gray-800 hover:bg-gray-900"
                                            : "border-gray-100 hover:bg-gray-50"
                                            }`}
                                    >
                                        {/* Index */}
                                        <td className="px-5 py-4 text-gray-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </td>

                                        {/* Employee */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${isDark
                                                    ? "bg-gray-800 text-white"
                                                    : "bg-gray-100 text-gray-800"
                                                    }`}>
                                                    {leave.employee?.name?.charAt(0)?.toUpperCase() || "U"}
                                                </div>

                                                <div>
                                                    <p className={`font-semibold ${isDark ? "text-gray-100" : "text-gray-900"
                                                        }`}>
                                                        {leave.employee?.name || "Unknown"}
                                                    </p>
                                                    <p className="mt-0.5 text-xs text-gray-400">
                                                        {leave.employee?.email || "Employee"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Leave Type */}
                                        <td className="px-5 py-4">
                                            <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${isDark
                                                ? "bg-gray-800 text-gray-300"
                                                : "bg-gray-100 text-gray-700"
                                                }`}>
                                                {leave.leaveType}
                                            </span>
                                        </td>

                                        {/* Duration */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-medium">
                                                    {new Date(leave.startDate).toLocaleDateString(
                                                        "en-GB",
                                                        { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }
                                                    )}
                                                </span>

                                                <FaArrowRight className="text-gray-400" size={11} />

                                                <span className="text-xs font-medium">
                                                    {new Date(leave.endDate).toLocaleDateString(
                                                        "en-GB",
                                                        { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }
                                                    )}
                                                </span>
                                            </div>

                                            <p className="mt-1 text-xs text-gray-400">
                                                {leave.totalDays} {leave.totalDays === 1 ? "Day" : "Days"}
                                            </p>
                                        </td>

                                        {/* Status */}
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status[leave.status]} ${isDark ? "text-black" : ""}`}>
                                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                {leave.status}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(leave._id)}
                                                    title="Edit Leave"
                                                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${isDark
                                                        ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                                                        : "text-gray-600 hover:bg-gray-200 hover:text-black"
                                                        }`}
                                                >
                                                    <FaEdit size={14} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(leave._id)}
                                                    title="Delete Leave"
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 hover:text-red-700"
                                                >
                                                    <FaTrash size={14} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Empty State */}
                        {filteredLeaves.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-5 py-16">
                                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${isDark ? "bg-gray-800" : "bg-gray-100"
                                    }`}>
                                    <FaCalendar className="text-2xl text-gray-400" />
                                </div>

                                <h4 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"
                                    }`}>
                                    No Leave Applications
                                </h4>

                                <p className="mt-1 text-sm text-gray-400">
                                    There are currently no leave records available.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {filteredLeaves.length > 0 && (
                        <div className={`border-t px-5 py-4 ${isDark
                            ? "border-gray-800 bg-gray-900"
                            : "border-gray-100 bg-gray-50"
                            }`}>
                            <p className="text-xs text-gray-400">
                                Showing <span className="font-semibold text-current">{leaves.length}</span> leave applications
                            </p>
                        </div>
                    )}
                </div >

            )
            }
        </>
    );
};