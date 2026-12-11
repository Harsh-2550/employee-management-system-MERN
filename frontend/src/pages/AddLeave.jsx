import { useState, useEffect } from "react";
import { FaCalendarAlt, FaClock, FaFileAlt, FaPaperPlane, FaBriefcase } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { handleCreateEmployeeLeave, handleGetLeavesById, handleUpdateEmployeeLeave } from "../api/database";
import { useAuth } from "../context/AuthContext";

export default function AddLeave() {
    const [form, setForm] = useState({
        leaveType: "",
        startDate: "",
        endDate: "",
        totalDays: 0,
        reason: "",
        status: ""
    });
    const params = useParams();
    const id = params.id;
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (form.startDate && form.endDate) {
            const start = new Date(form.startDate);
            const end = new Date(form.endDate);

            const diff = Math.ceil(
                (end - start) / (1000 * 60 * 60 * 24)
            ) + 1;

            setForm(prev => ({
                ...prev,
                totalDays: diff > 0 ? diff : 0
            }));
        } else {
            setForm(prev => ({ ...prev, totalDays: 0 }));
        }
    }, [form.startDate, form.endDate]);

    useEffect(() => {
        if (id) {
            handleGetLeavesById(id)
                .then((response) => {
                    if (response.success) {
                        setForm({ ...form, leaveType: response.data.leaveType, startDate: response.data.startDate.split('T')[0], endDate: response.data.endDate.split("T")[0], totalDays: response.data.totalDays, reason: response.data.reason, status: response.data.status });
                    }
                })
                .catch((error) => {
                    console.log("fetch leave by id Error: ", error);
                    navigate('/admin/leaves');
                });
        }
    }, [])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.totalDays < 1) {
            alert("Please select a valid date range.");
            return;
        }

        if (id) {
            handleUpdateEmployeeLeave(id, form)
                .then(() => {
                    console.log('leave updated successfully');
                    navigate(`/${user.role}/leaves`);
                })
                .catch((error) => console.log('leave update failed', error));
            return;
        }

        handleCreateEmployeeLeave(form)
            .then(() => {
                console.log('leave created successfully');
                navigate(`/${user.role}/leaves`);
                return;
            })
            .catch((error) => console.log('leave created failed', error));
    };

    const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-gray-200";

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="mx-auto max-w-3xl">

                {/* Header */}
                <div className="mb-7">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
                        <FaBriefcase size={23} />
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-gray-950">
                        Apply for Leave
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Submit your leave request for administrative approval.
                    </p>
                </div>

                {/*  */}

                {/* Form Card */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-6 py-5 md:px-8">
                        <h2 className="font-semibold text-gray-900">
                            Leave Application Details
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Fill in all required information below.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 p-6 md:p-8">

                        {/* Leave Type */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                Leave Type <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="leaveType"
                                value={form.leaveType}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            >
                                <option value="">Select leave type</option>
                                <option value="Casual Leave">Casual Leave</option>
                                <option value="Sick Leave">Sick Leave</option>
                                <option value="Paid Leave">Paid Leave</option>
                                <option value="Unpaid Leave">Unpaid Leave</option>
                                <option value="Emergency Leave">Emergency Leave</option>
                            </select>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                    <FaCalendarAlt size={16} />
                                    Start Date <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={form.startDate}
                                    onChange={handleChange}
                                    min={new Date().toISOString().split("T")[0]}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                    <FaCalendarAlt size={16} />
                                    End Date <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="date"
                                    name="endDate"
                                    value={form.endDate}
                                    onChange={handleChange}
                                    min={form.startDate || new Date().toISOString().split("T")[0]}
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* Total Days */}
                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
                                        <FaClock size={19} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            Total Leave Duration
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Calculated automatically
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-3xl font-bold text-gray-950">
                                        {form.totalDays}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {form.totalDays === 1 ? "Day" : "Days"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Reason */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                <FaFileAlt size={16} />
                                Reason for Leave <span className="text-red-500">*</span>
                            </label>

                            <textarea
                                name="reason"
                                value={form.reason}
                                onChange={handleChange}
                                rows={5}
                                required
                                minLength={5}
                                maxLength={500}
                                placeholder="Please explain why you need leave..."
                                className={`${inputClass} resize-none`}
                            />

                            <p className="mt-1 text-right text-xs text-gray-400">
                                {form.reason.length}/500 characters
                            </p>
                        </div>

                        {/* Leave status for admin */}
                        {
                            user.role === "admin"
                                ? <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Leave Status <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                        required
                                        className={inputClass}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Approved">Approved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>
                                : ""
                        }

                        {/* Notice */}
                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <p className="text-xs leading-5 text-gray-600">
                                <span className="font-bold text-gray-900">Note: </span>
                                Your leave application will be submitted with Pending
                                status. The administrator will review and update your
                                application status.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

                            <button
                                type="reset"
                                onClick={() => {
                                    navigate(`/${user.role}/leaves`);
                                }}
                                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={!form.leaveType || !form.startDate || !form.endDate || form.totalDays < 1 || !form.reason.trim()}
                                className="flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FaPaperPlane size={16} />
                                Submit Application
                            </button>
                        </div>

                    </form>
                </div>

                <p className="mt-5 text-center text-xs text-gray-400">
                    Employee Management System · Leave Management
                </p>

            </div>
        </div>
    );
}
