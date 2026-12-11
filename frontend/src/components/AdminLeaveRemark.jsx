import React, { useState } from "react";
import { usetheme } from "../context/ThemeContext";
import {
    IoClose,
    IoCheckmarkCircleOutline,
    IoCloseCircleOutline,
    IoCalendarOutline,
    IoPersonOutline,
    IoChatboxEllipsesOutline,
} from "react-icons/io5";

const AdminLeaveRemark = ({
    leave,
    onClose,
    onSubmit,
}) => {
    const { isDark } = usetheme();

    const [remark, setRemark] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!status) {
            alert("Please select an action.");
            return;
        }

        if (!remark.trim()) {
            alert("Please enter an admin remark.");
            return;
        }

        onSubmit({
            status,
            adminRemark: remark.trim(),
        });
    };

    const theme = {
        bg: isDark ? "bg-[#111827]" : "bg-white",
        text: isDark ? "text-gray-100" : "text-gray-800",
        muted: isDark ? "text-gray-400" : "text-gray-500",
        border: isDark ? "border-gray-700" : "border-gray-200",
        input: isDark
            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400",
        card: isDark ? "bg-gray-800/60" : "bg-gray-50",
    };

    return (
        <div className="absolute top-0 left-0 w-full flex items-center justify-center bg-black/50 p-4 text-xs">

            <div className={`w-full max-w-lg rounded-2xl border ${theme.border} ${theme.bg} shadow-2xl`}>

                {/* Header */}
                <div className={`flex items-center justify-between border-b ${theme.border} p-5`}>
                    <div>
                        <h2 className={`text-xl font-semibold ${theme.text}`}>
                            Review Leave Application
                        </h2>
                        <p className={`mt-1 text-sm ${theme.muted}`}>
                            Review and provide your decision.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className={`rounded-lg p-2 ${theme.muted} hover:bg-gray-500/10`}
                    >
                        <IoClose size={22} />
                    </button>
                </div>

                {/* Leave Details */}
                <div className="space-y-4 p-5">

                    <div className={`rounded-xl p-4 ${theme.card}`}>
                        <div className="mb-3 flex items-center gap-2">
                            <IoPersonOutline className={theme.muted} />
                            <span className={`font-medium ${theme.text}`}>
                                {leave?.employee?.name || "Employee"}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className={theme.muted}>Leave Type</p>
                                <p className={`mt-1 font-medium ${theme.text}`}>
                                    {leave?.leaveType}
                                </p>
                            </div>

                            <div>
                                <p className={theme.muted}>Total Days</p>
                                <p className={`mt-1 font-medium ${theme.text}`}>
                                    {leave?.totalDays} Days
                                </p>
                            </div>

                            <div>
                                <p className={theme.muted}>Start Date</p>
                                <p className={`mt-1 ${theme.text}`}>
                                    {leave?.startDate
                                        ? new Date(leave.startDate).toLocaleDateString()
                                        : "-"}
                                </p>
                            </div>

                            <div>
                                <p className={theme.muted}>End Date</p>
                                <p className={`mt-1 ${theme.text}`}>
                                    {leave?.endDate
                                        ? new Date(leave.endDate).toLocaleDateString()
                                        : "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Employee Reason */}
                    <div>
                        <label className={`mb-2 block text-sm font-medium ${theme.text}`}>
                            Employee's Reason
                        </label>

                        <div className={`rounded-xl border p-3 text-sm ${theme.border} ${theme.card} ${theme.muted}`}>
                            {leave?.reason || "No reason provided."}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* Admin Remark */}
                        <div className="mb-5">
                            <label className={`mb-2 flex items-center gap-2 text-sm font-medium ${theme.text}`}>
                                <IoChatboxEllipsesOutline size={18} />
                                Admin Remark
                                <span className="text-red-500">*</span>
                            </label>

                            <textarea
                                rows={4}
                                value={remark}
                                onChange={(e) => setRemark(e.target.value)}
                                placeholder="Enter reason for approving or rejecting this leave..."
                                className={`w-full resize-none rounded-xl border p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${theme.input}`}
                                required
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">

                            <button
                                type="button"
                                onClick={() => setStatus("Approved")}
                                className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${status === "Approved"
                                        ? "border-green-500 bg-green-500 text-white"
                                        : isDark
                                            ? "border-gray-700 text-gray-300 hover:bg-green-500/10"
                                            : "border-gray-200 text-gray-600 hover:bg-green-50"
                                    }`}
                            >
                                <IoCheckmarkCircleOutline size={19} />
                                Approve
                            </button>

                            <button
                                type="button"
                                onClick={() => setStatus("Rejected")}
                                className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${status === "Rejected"
                                        ? "border-red-500 bg-red-500 text-white"
                                        : isDark
                                            ? "border-gray-700 text-gray-300 hover:bg-red-500/10"
                                            : "border-gray-200 text-gray-600 hover:bg-red-50"
                                    }`}
                            >
                                <IoCloseCircleOutline size={19} />
                                Reject
                            </button>

                        </div>

                        <button
                            type="submit"
                            disabled={!status || !remark.trim()}
                            className="mt-4 w-full rounded-xl bg-blue-600 p-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Submit Decision
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLeaveRemark;
