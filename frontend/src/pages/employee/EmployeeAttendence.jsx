
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { usetheme } from "../../context/ThemeContext";
import { handlegetAttendence } from "../../api/database";

// const API = "/api/attendance";

const STATUS_CONFIG = {
    present: {
        label: "Present",
        light: "bg-green-100 text-green-700 border-green-200",
        dark: "bg-green-500/20 text-green-400 border-green-500/30",
        dot: "bg-green-500",
    },
    absent: {
        label: "Absent",
        light: "bg-red-100 text-red-700 border-red-200",
        dark: "bg-red-500/20 text-red-400 border-red-500/30",
        dot: "bg-red-500",
    },
    "half day": {
        label: "Half Day",
        light: "bg-yellow-100 text-yellow-700 border-yellow-200",
        dark: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        dot: "bg-yellow-500",
    },
    leave: {
        label: "Leave",
        light: "bg-blue-100 text-blue-700 border-blue-200",
        dark: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        dot: "bg-blue-500",
    },
};

export default function EmployeeAttendance() {
    const today = new Date();

    const [currentMonth, setCurrentMonth] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1)
    );

    const [attendance, setAttendance] = useState([]);
    const [selectedDay, setSelectedDay] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const { user } = useAuth();
    const { isDark } = usetheme();

    const monthName = currentMonth.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
    });

    const theme = {
        container: isDark
            ? "bg-[#111111] text-white"
            : "bg-white text-gray-900",

        card: isDark
            ? "bg-[#1b1b1b] border-gray-800"
            : "bg-white border-gray-200",

        muted: isDark ? "text-gray-400" : "text-gray-500",

        secondary: isDark
            ? "bg-[#252525] hover:bg-[#333333] text-white"
            : "bg-gray-100 hover:bg-gray-200 text-gray-700",

        border: isDark ? "border-gray-800" : "border-gray-100",
    };

    // Get attendance for a specific date
    useEffect(() => {
        const controller = new AbortController();

        const fetchMonthlyAttendance = async () => {
            try {
                setLoading(true);
                setError("");

                if (!user?._id) {
                    throw new Error("Employee information not found.");
                }

                const daysInMonth = new Date(year, month + 1, 0).getDate();

                // Fetch all dates in parallel
                const requests = Array.from(
                    { length: daysInMonth },
                    (_, index) => {
                        const day = index + 1;

                        const date = [
                            year,
                            String(month + 1).padStart(2, "0"),
                            String(day).padStart(2, "0"),
                        ].join("-");

                        return handlegetAttendence()
                        .then((response) => {
                            if (!response.success) {
                                throw new Error(
                                    response.message || "Attendance request failed"
                                );
                            }

                            return {
                                date,
                                records: response.data || [],
                            };
                        })
                    }
                );

                const results = await Promise.all(requests);

                if (controller.signal.aborted) return;

                const employeeRecords = results.flatMap(item => {
                    return item.records
                        .filter(record => {
                            const employeeId =
                                record.employee?._id || record.employee;

                            return String(employeeId) === String(user._id);
                        })
                        .map(record => ({
                            ...record,
                            calendarDate: item.date,
                        }));
                });

                setAttendance(employeeRecords);

            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error(err);
                    setError(err.message || "Unable to load attendance.");
                    setAttendance([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchMonthlyAttendance();

        return () => controller.abort();
    }, [year, month, user?._id]);

    // Create attendance map
    const attendanceMap = useMemo(() => {
        const map = new Map();

        attendance.forEach(record => {
            map.set(record.calendarDate, record);
        });

        return map;
    }, [attendance]);

    // Monthly summary
    const summary = useMemo(() => ({
        present: attendance.filter(a => a.status === "present").length,
        absent: attendance.filter(a => a.status === "absent").length,
        halfDay: attendance.filter(a => a.status === "half day").length,
        leave: attendance.filter(a => a.status === "leave").length,
        total: attendance.length,
    }), [attendance]);

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    // Calendar grid
    const calendarDays = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ];

    const getDateKey = day => {
        return [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0"),
        ].join("-");
    };

    // Month navigation
    const changeMonth = direction => {
        setSelectedDay(null);

        setCurrentMonth(
            new Date(year, month + direction, 1)
        );
    };

    const isToday = day => {
        return (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        );
    };

    const selectedRecord = selectedDay
        ? attendanceMap.get(getDateKey(selectedDay))
        : null;

    // Loading skeleton
    if (loading) {
        return (
            <div className={`min-h-screen p-4 md:p-7 ${theme.container}`}>
                <div className="animate-pulse space-y-6">
                    <div className={`h-8 w-56 rounded ${theme.secondary}`} />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map(i => (
                            <div
                                key={i}
                                className={`h-24 rounded-xl border ${theme.card}`}
                            />
                        ))}
                    </div>

                    <div className={`h-[450] rounded-xl ${theme.secondary}`} />
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen p-4 md:p-7 ${theme.container}`}>

            {/* Header */}
            <div className="mb-7">
                <h1 className="text-2xl font-bold">
                    My Attendance
                </h1>

                <p className={`text-sm mt-1 ${theme.muted}`}>
                    View your monthly attendance and working days.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
                {[
                    { label: "Present", value: summary.present, color: "text-green-500" },
                    { label: "Absent", value: summary.absent, color: "text-red-500" },
                    { label: "Half Day", value: summary.halfDay, color: "text-yellow-500" },
                    { label: "On Leave", value: summary.leave, color: "text-blue-500" },
                ].map(item => (
                    <div
                        key={item.label}
                        className={`border rounded-xl p-4 ${theme.card}`}
                    >
                        <p className={`text-sm ${theme.muted}`}>
                            {item.label}
                        </p>

                        <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
                            {item.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Calendar */}
            <div className={`border rounded-xl p-4 md:p-6 ${theme.card}`}>

                {/* Calendar Header */}
                <div className="flex items-center justify-between gap-3 mb-6">

                    <div>
                        <h2 className="text-lg font-bold">
                            Attendance Calendar
                        </h2>

                        <p className={`text-sm mt-1 ${theme.muted}`}>
                            {monthName}
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => changeMonth(-1)}
                            className={`w-10 h-10 rounded-lg ${theme.secondary}`}
                            aria-label="Previous month"
                        >
                            ‹
                        </button>

                        <button
                            onClick={() => changeMonth(1)}
                            className={`w-10 h-10 rounded-lg ${theme.secondary}`}
                            aria-label="Next month"
                        >
                            ›
                        </button>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 text-red-500 text-sm">
                        {error}
                    </div>
                )}

                {/* Weekdays */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div
                            key={day}
                            className={`text-center text-xs md:text-sm font-semibold py-2 ${theme.muted}`}
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2">

                    {calendarDays.map((day, index) => {
                        if (!day) {
                            return (
                                <div key={`empty-${index}`} />
                            );
                        }

                        const dateKey = getDateKey(day);
                        const record = attendanceMap.get(dateKey);
                        const config = record
                            ? STATUS_CONFIG[record.status]
                            : null;

                        const isSelected = selectedDay === day;

                        const isFuture =
                            new Date(year, month, day) >
                            new Date(today.getFullYear(), today.getMonth(), today.getDate());

                        return (
                            <button
                                key={day}
                                disabled={isFuture}
                                onClick={() => setSelectedDay(day)}
                                className={`
                                    min-h-[65] md:min-h-[90]
                                    rounded-lg border p-2
                                    flex flex-col items-center justify-center
                                    transition-all
                                    ${config
                                        ? isDark ? config.dark : config.light
                                        : isDark
                                            ? "bg-[#222222] border-gray-800 text-gray-300"
                                            : "bg-gray-50 border-gray-200 text-gray-700"
                                    }
                                    ${isSelected ? "ring-2 ring-gray-500 ring-offset-2" : ""}
                                    ${isToday(day) ? "outline-2 outline-offset-2 outline-gray-500" : ""}
                                    ${isFuture ? "opacity-30 cursor-not-allowed" : "hover:scale-[1.03]"}
                                `}
                            >
                                <span className="text-sm md:text-base font-semibold">
                                    {day}
                                </span>

                                {config && (
                                    <span className="text-[9px] md:text-xs font-medium mt-1">
                                        {config.label}
                                    </span>
                                )}

                                {!config && !isFuture && (
                                    <span className="text-[9px] mt-1 opacity-60">
                                        No record
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className={`flex flex-wrap gap-x-5 gap-y-3 mt-7 pt-5 border-t ${theme.border}`}>
                    {Object.entries(STATUS_CONFIG).map(([key, item]) => (
                        <div key={key} className="flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-sm ${item.dot}`} />
                            <span className={`text-xs ${theme.muted}`}>
                                {item.label}
                            </span>
                        </div>
                    ))}

                    <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-sm ${isDark ? "bg-[#444]" : "bg-gray-200"}`} />
                        <span className={`text-xs ${theme.muted}`}>
                            No Record
                        </span>
                    </div>
                </div>
            </div>

            {/* Selected Date Details */}
            {selectedDay !== null && (
                <div className={`mt-5 border rounded-xl p-5 ${theme.card}`}>
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h3 className="font-semibold">
                                Attendance Details
                            </h3>

                            <p className={`text-sm mt-1 ${theme.muted}`}>
                                {new Date(year, month, selectedDay).toLocaleDateString(
                                    "en-IN",
                                    {
                                        weekday: "long",
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    }
                                )}
                            </p>
                        </div>

                        <button
                            onClick={() => setSelectedDay(null)}
                            className={`w-8 h-8 rounded-lg ${theme.secondary}`}
                        >
                            ✕
                        </button>
                    </div>

                    <div className={`mt-4 p-4 rounded-lg ${
                        selectedRecord
                            ? isDark
                                ? STATUS_CONFIG[selectedRecord.status]?.dark
                                : STATUS_CONFIG[selectedRecord.status]?.light
                            : theme.secondary
                    }`}>
                        <p className="text-sm font-semibold capitalize">
                            {selectedRecord
                                ? STATUS_CONFIG[selectedRecord.status]?.label || selectedRecord.status
                                : "No attendance record"}
                        </p>

                        <p className="text-xs mt-1 opacity-80">
                            {selectedRecord
                                ? "Your attendance has been recorded for this day."
                                : "No attendance information is available for this day."}
                        </p>
                    </div>
                </div>
            )}

        </div>
    );
}
