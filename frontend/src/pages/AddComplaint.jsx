
import React, { useState } from "react";
import {
    FaFileAlt,
    FaCommentDots,
    FaPaperPlane,
    FaArrowLeft,
    FaExclamationCircle
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { usetheme } from "../context/ThemeContext";
import { handleCreateComplaint } from "../api/database";
import { useAuth } from "../context/AuthContext";

export default function AddComplaint() {

    const { isDark } = usetheme();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [complaint, setComplaint] = useState({
        title: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!complaint.title.trim() || !complaint.description.trim()) {
            setError("Please fill in all required fields.");
            return;
        }

        try {
            setLoading(true);

            const response = handleCreateComplaint(complaint);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to submit complaint.");
            }

            navigate(`/${user.role}/complaints`);

        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const card = isDark
        ? "bg-gray-900 border-gray-700"
        : "bg-white border-gray-200";

    const heading = isDark ? "text-white" : "text-gray-900";
    const muted = isDark ? "text-gray-400" : "text-gray-500";

    const inputStyle = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 ${
        isDark
            ? "bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-white focus:ring-2 focus:ring-white/10"
            : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-black focus:ring-2 focus:ring-black/10"
    }`;

    return (
        <div className="max-w-3xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-center gap-4">

                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${
                        isDark
                            ? "border-gray-700 text-gray-300 hover:bg-gray-800"
                            : "border-gray-200 text-gray-600 hover:bg-gray-100"
                    }`}
                >
                    <FaArrowLeft />
                </button>

                <div>
                    <h1 className={`text-2xl font-bold ${heading}`}>
                        Submit a Complaint
                    </h1>
                    <p className={`text-sm mt-1 ${muted}`}>
                        Share your concern with the administration.
                    </p>
                </div>

            </div>

            {/* Form Card */}
            <div className={`border rounded-2xl shadow-xl shadow-black/5 overflow-hidden ${card}`}>

                {/* Card Header */}
                <div className={`px-7 py-6 border-b ${
                    isDark
                        ? "bg-gray-800/60 border-gray-700"
                        : "bg-gray-50 border-gray-200"
                }`}>
                    <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${
                            isDark
                                ? "bg-gray-700 text-white"
                                : "bg-gray-200 text-gray-800"
                        }`}>
                            <FaFileAlt />
                        </div>

                        <div>
                            <h3 className={`font-bold ${heading}`}>
                                Complaint Information
                            </h3>
                            <p className={`text-xs mt-1 ${muted}`}>
                                Provide accurate details about your concern.
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-7 space-y-6">

                    {/* Error Message */}
                    {error && (
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                            <FaExclamationCircle />
                            {error}
                        </div>
                    )}

                    {/* Complaint Title */}
                    <div>
                        <label className={`block text-sm font-semibold mb-2 ${heading}`}>
                            Complaint Title
                            <span className="text-red-500 ml-1">*</span>
                        </label>

                        <input
                            type="text"
                            value={complaint.title}
                            onChange={(e) =>
                                setComplaint(prev => ({
                                    ...prev,
                                    title: e.target.value
                                }))
                            }
                            placeholder="Enter a short complaint title"
                            maxLength={100}
                            required
                            className={inputStyle}
                        />

                        <p className={`text-xs mt-2 text-right ${muted}`}>
                            {complaint.title.length}/100 characters
                        </p>
                    </div>

                    {/* Description */}
                    <div>
                        <label className={`block text-sm font-semibold mb-2 ${heading}`}>
                            Complaint Description
                            <span className="text-red-500 ml-1">*</span>
                        </label>

                        <textarea
                            rows={6}
                            value={complaint.description}
                            onChange={(e) =>
                                setComplaint(prev => ({
                                    ...prev,
                                    description: e.target.value
                                }))
                            }
                            placeholder="Describe your complaint in detail. Include relevant information such as what happened, when it happened, and who was involved..."
                            maxLength={2000}
                            required
                            className={`${inputStyle} resize-none`}
                        />

                        <p className={`text-xs mt-2 text-right ${muted}`}>
                            {complaint.description.length}/2000 characters
                        </p>
                    </div>

                    {/* Information Note */}
                    <div className={`rounded-xl p-4 border flex gap-3 ${
                        isDark
                            ? "bg-gray-800/60 border-gray-700"
                            : "bg-gray-50 border-gray-200"
                    }`}>
                        <FaCommentDots className={`mt-0.5 ${muted}`} />

                        <div>
                            <p className={`text-sm font-semibold ${heading}`}>
                                Important Information
                            </p>
                            <p className={`text-xs leading-5 mt-1 ${muted}`}>
                                Your complaint will be sent to the administration.
                                You can track its status from your complaints section.
                            </p>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className={`flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t ${
                        isDark ? "border-gray-700" : "border-gray-200"
                    }`}>

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            disabled={loading}
                            className={`px-6 py-3 rounded-xl border text-sm font-semibold transition ${
                                isDark
                                    ? "border-gray-600 text-gray-300 hover:bg-gray-800"
                                    : "border-gray-300 text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold transition active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${
                                isDark
                                    ? "bg-white text-black hover:bg-gray-200"
                                    : "bg-black text-white hover:bg-gray-800"
                            }`}
                        >
                            <FaPaperPlane />
                            {loading ? "Submitting..." : "Submit Complaint"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}
