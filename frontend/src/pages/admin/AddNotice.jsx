import { usetheme } from "../../context/ThemeContext";
import { useState } from "react";
import {
    FaBullhorn,
    FaHeading,
    FaAlignLeft,
    FaCalendarAlt,
    FaLayerGroup,
    FaFlag,
    FaPaperPlane,
    FaTimes,
    FaCheckCircle
} from "react-icons/fa";
import { handleCreateNotice } from "../../api/database";
import { useNavigate } from "react-router-dom";

export default function AddNotice({ onSuccess }) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        expiryDate: ""
    });
    const { isDark } = usetheme();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({
        type: "",
        text: ""
    });

    const theme = {
        card: isDark
            ? "bg-[#181818] border-gray-800"
            : "bg-white border-gray-200",

        text: isDark
            ? "text-white"
            : "text-gray-900",

        muted: isDark
            ? "text-gray-400"
            : "text-gray-500",

        input: isDark
            ? "bg-[#222] border-gray-700 text-white placeholder-gray-500"
            : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400",

        label: isDark
            ? "text-gray-300"
            : "text-gray-700"
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: "", text: "" });

        if (!formData.title.trim() || !formData.description.trim()) {
            setMessage({
                type: "error",
                text: "Please fill in all required fields."
            });
            return;
        }

        try {
            setLoading(true);

            const response = await handleCreateNotice(formData);

            if (!response.success) {
                throw new Error(response.message || "Failed to create notice");
            }

            setMessage({
                type: "success",
                text: "Notice published successfully!"
            });

            setFormData({
                title: "",
                description: "",
                priority: "Medium",
                expiryDate: ""
            });

            if (onSuccess) onSuccess(response.data);

        } catch (error) {
            setMessage({
                type: "error",
                text: error.message
            });
        } finally {
            setLoading(false);
        }

        setTimeout(() => {
            navigate('/admin/notices');
        }, 3000);
    };

    const handleReset = () => {
        setFormData({
            title: "",
            description: "",
            priority: "Medium",
            expiryDate: ""
        });

        setMessage({ type: "", text: "" });
    };

    const inputClass = `w-full px-4 py-3 rounded-lg border outline-none transition focus:ring-2 focus:ring-blue-500 ${theme.input}`;

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                    <FaBullhorn size={22} />
                </div>

                <div>
                    <h2 className={`text-2xl font-bold ${theme.text}`}>
                        Create New Notice
                    </h2>
                    <p className={`text-sm mt-1 ${theme.muted}`}>
                        Share important announcements with your employees.
                    </p>
                </div>
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className={`rounded-2xl border p-5 sm:p-7 space-y-6 ${theme.card}`}
            >

                {/* Notice Title */}
                <div>
                    <label className={`flex items-center gap-2 text-sm font-semibold mb-2 ${theme.label}`}>
                        <FaHeading className="text-blue-500" />
                        Notice Title *
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter notice title"
                        maxLength={150}
                        required
                        className={inputClass}
                    />
                </div>

                {/* Description */}
                <div>
                    <label className={`flex items-center gap-2 text-sm font-semibold mb-2 ${theme.label}`}>
                        <FaAlignLeft className="text-blue-500" />
                        Notice Description *
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Write your notice details here..."
                        rows={7}
                        maxLength={5000}
                        required
                        className={`${inputClass} resize-y`}
                    />

                    <p className={`text-xs text-right mt-1 ${theme.muted}`}>
                        {formData.description.length}/5000 characters
                    </p>
                </div>

                {/* Category and Priority */}
                <div className="grid sm:grid-cols-2 gap-5">

                    {/* <div>
                        <label className={`flex items-center gap-2 text-sm font-semibold mb-2 ${theme.label}`}>
                            <FaLayerGroup className="text-blue-500" />
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="General">General</option>
                            <option value="Holiday">Holiday</option>
                            <option value="Event">Event</option>
                            <option value="Urgent">Urgent</option>
                        </select>
                    </div> */}

                    <div>
                        <label className={`flex items-center gap-2 text-sm font-semibold mb-2 ${theme.label}`}>
                            <FaFlag className="text-blue-500" />
                            Priority
                        </label>

                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                    {/* Expiry Date */}
                    <div>
                        <label className={`flex items-center gap-2 text-sm font-semibold mb-2 ${theme.label}`}>
                            <FaCalendarAlt className="text-blue-500" />
                            Notice Expiry Date
                        </label>

                        <input
                            type="date"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleChange}
                            min={new Date().toLocaleDateString("en-CA")}
                            className={inputClass}
                        />

                        <p className={`text-xs mt-2 ${theme.muted}`}>
                            Leave empty if the notice has no expiry date.
                        </p>
                    </div>
                </div>


                {/* Message */}
                {message.text && (
                    <div className={`flex items-center gap-2 p-4 rounded-lg text-sm ${message.type === "success"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}>
                        {message.type === "success" && <FaCheckCircle />}
                        {message.text}
                    </div>
                )}

                {/* Actions */}
                <div className={`flex flex-col-reverse sm:flex-row justify-end gap-3 border-t pt-5 ${isDark ? "border-gray-800" : "border-gray-100"
                    }`}>

                    <button
                        type="button"
                        onClick={handleReset}
                        disabled={loading}
                        className={`px-5 py-3 rounded-lg border font-semibold text-sm flex items-center justify-center gap-2 ${isDark
                                ? "border-gray-700 hover:bg-gray-800 text-gray-300"
                                : "border-gray-300 hover:bg-gray-100 text-gray-700"
                            }`}
                    >
                        <FaTimes />
                        Clear Form
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                    >
                        <FaPaperPlane />
                        {loading ? "Publishing..." : "Publish Notice"}
                    </button>
                </div>
            </form>
        </div>
    );
}
