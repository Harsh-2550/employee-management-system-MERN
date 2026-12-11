import { useEffect, useMemo, useState } from "react";
import { usetheme } from "../../context/ThemeContext";
import { handlegetAllAttendence, handlegetCreateAttendence, handlegetEmployees, handlegetUpdateAttendence } from "../../api/database";

// const API = {
//     employees: "/api/employees",
//     attendance: "/api/attendance",
// };

const STATUSES = ["present", "absent", "half day", "leave"];

export default function AddAttendence() {
    const getToday = () => {
        const date = new Date();
        const offset = date.getTimezoneOffset();
        return new Date(date.getTime() - offset * 60000)
            .toISOString()
            .split("T")[0];
    };

    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);

    const [selectedDate, setSelectedDate] = useState(getToday());
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const { isDark } = usetheme();
    const [existingAttendanceIds, setExistingAttendanceIds] = useState([]);

    // Theme
    const theme = {
        container: isDark
            ? "bg-[#111111] text-white"
            : "bg-white text-gray-900",

        card: isDark
            ? "bg-[#1b1b1b] border-gray-800"
            : "bg-white border-gray-200",

        input: isDark
            ? "bg-[#222222] border-gray-700 text-white"
            : "bg-white border-gray-300 text-gray-900",

        muted: isDark ? "text-gray-400" : "text-gray-500",

        secondary: isDark
            ? "bg-[#222222] text-gray-300 hover:bg-[#303030]"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200",

        tableHead: isDark
            ? "bg-[#222222] text-gray-300"
            : "bg-gray-50 text-gray-600",

        tableRow: isDark
            ? "border-gray-800 hover:bg-[#222222]"
            : "border-gray-100 hover:bg-gray-50",
    };

    // Fetch all employees
    const fetchEmployees = async () => {
        const response = await handlegetEmployees();

        if (!response.ok || response.success === false) {
            throw new Error(result.message || "Failed to fetch employees");
        }

        const employeeList = Array.isArray(result)
            ? result
            : Array.isArray(result.data)
                ? result.data
                : Array.isArray(result.employees)
                    ? result.employees
                    : [];

        setEmployees(employeeList);
    };

    // Fetch attendance for selected date
    const fetchAttendance = async () => {
        const response = await handlegetAllAttendence(selectedDate);

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Failed to fetch attendance"
            );
        }

        const records = Array.isArray(result.data)
            ? result.data
            : [];

        setAttendance(records);
    };

    // Initial loading and date changes
    useEffect(() => {
        let active = true;

        const loadData = async () => {
            try {
                setLoading(true);
                setError("");
                setSuccess("");

                // ✨✨✨
                const [employeeResponse, attendanceResponse] =
                    await Promise.all([
                        handlegetEmployees(),
                        handlegetAllAttendence(selectedDate)
                    ]);


                const employeeResult = employeeResponse;
                const attendanceResult = attendanceResponse;

                console.log(employeeResult, attendanceResult);

                if (employeeResult.success === false) {
                    throw new Error(
                        employeeResult.message || "Failed to fetch employees"
                    );
                }

                if (!attendanceResult.success) {
                    throw new Error(
                        attendanceResult.message || "Failed to fetch attendance"
                    );
                }

                const employeeList = Array.isArray(employeeResult)
                    ? employeeResult
                    : employeeResult.users || employeeResult.employees || [];

                const attendanceList = Array.isArray(attendanceResult.data)
                    ? attendanceResult.data
                    : [];

                setExistingAttendanceIds(
                    attendanceList.map(item =>
                        String(item.employee?._id || item.employee)
                    )
                );

                if (!active) return;

                // Map existing attendance by employee ID
                const attendanceMap = new Map(
                    attendanceList.map(item => [
                        String(item.employee?._id || item.employee),
                        item.status
                    ])
                );

                setEmployees(employeeList);

                // Each employee gets their existing status
                // or an empty status if attendance is not marked.
                setAttendance(
                    employeeList.map(employee => ({
                        employeeId: String(employee._id),
                        status: attendanceMap.get(String(employee._id)) || ""
                    }))
                );

            } catch (err) {
                if (active) {
                    console.error(err);
                    setError("Something went wrong");
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadData();

        return () => {
            active = false;
        };
    }, [selectedDate]);

    // Update individual employee attendance
    const updateStatus = (employeeId, newStatus) => {
        setAttendance(prev =>
            prev.map(item =>
                item.employeeId === employeeId
                    ? { ...item, status: newStatus }
                    : item
            )
        );

        setSuccess("");
        setError("");
    };

    // Filter employees
    const filteredEmployees = useMemo(() => {
        return employees.filter(employee => {
            const fullName =
                `${employee.name || ""}`
                    .toLowerCase();

            const email = (employee.email || "").toLowerCase();

            const searchValue = search.toLowerCase();

            const record = attendance.find(
                item => item.employeeId === String(employee._id)
            );

            const matchesSearch =
                fullName.includes(searchValue) ||
                email.includes(searchValue);

            const matchesStatus =
                statusFilter === "all" ||
                (statusFilter === "unmarked"
                    ? !record?.status
                    : record?.status === statusFilter);

            return matchesSearch && matchesStatus;
        });
    }, [employees, attendance, search, statusFilter]);

    // Attendance summary
    const summary = useMemo(() => ({
        total: employees.length,

        marked: attendance.filter(item => item.status).length,

        unmarked: attendance.filter(item => !item.status).length,

        present: attendance.filter(
            item => item.status === "present"
        ).length,

        absent: attendance.filter(
            item => item.status === "absent"
        ).length,

        halfDay: attendance.filter(
            item => item.status === "half day"
        ).length,

        leave: attendance.filter(
            item => item.status === "leave"
        ).length,

    }), [employees, attendance]);

    // Mark all employees with a selected status
    const markAll = (newStatus) => {
        setAttendance(prev =>
            prev.map(item => ({
                ...item,
                status: newStatus
            }))
        );

        setSuccess("");
    };

    // Save attendance

    const handleSave = async () => {
        try {
            setError("");
            setSuccess("");

            if (!employees.length) {
                setError("No employees available.");
                return;
            }

            const unmarked = attendance.filter(item => !item.status);

            if (unmarked.length > 0) {
                setError(
                    `Please mark attendance for all employees. ${unmarked.length} employees are unmarked.`
                );
                return;
            }

            setSaving(true);

            const existingIds = new Set(existingAttendanceIds);

            const updateRecords = attendance.filter(item =>
                existingIds.has(item.employeeId)
            );

            const newRecords = attendance.filter(item =>
                !existingIds.has(item.employeeId)
            );

            // Create new attendance
            if (newRecords.length > 0) {
                const response = await handlegetCreateAttendence({
                    attendence: newRecords.map(item => ({
                        employee: item.employeeId,
                        date: `${selectedDate}T00:00:00.000`,
                        status: item.status,
                    })),
                });

                if (!response.success) {
                    throw new Error(
                        response.message || "Failed to create attendance"
                    );
                }
            }

            // Update existing attendance
            if (updateRecords.length > 0) {
                const response = await handlegetUpdateAttendence({
                    date: `${selectedDate}`,
                    records: updateRecords.map(item => ({
                        employeeId: item.employeeId,
                        status: item.status,
                    })),
                });

                if (!response.success) {
                    throw new Error(
                        response.message || "Failed to update attendance"
                    );
                }
            }

            setSuccess("Attendance saved successfully!");

            // Reload attendance from database
            const response = await handlegetAllAttendence(selectedDate);

            console.log("error spot: " + response);

            if (!response.success) {
                throw new Error("Attendance saved, but refresh failed.");
            }

            const records = response.data || [];

            setExistingAttendanceIds(
                records.map(item =>
                    String(item.employee?._id || item.employee)
                )
            );

            const attendanceMap = new Map(
                records.map(item => [
                    String(item.employee?._id || item.employee),
                    item.status,
                ])
            );

            setAttendance(
                employees.map(employee => ({
                    employeeId: String(employee._id),
                    status: attendanceMap.get(String(employee._id)) || "",
                }))
            );

        } catch (error) {
            console.error("Save Attendance Error:", error);
            setError(error.message || "Failed to save attendance");
        } finally {
            setSaving(false);
        }
    };


    // Status styles
    const statusStyle = {
        present: isDark
            ? "bg-green-500/10 text-green-400 border-green-500/20"
            : "bg-green-100 text-green-700 border-green-200",

        absent: isDark
            ? "bg-red-500/10 text-red-400 border-red-500/20"
            : "bg-red-100 text-red-700 border-red-200",

        "half day": isDark
            ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
            : "bg-yellow-100 text-yellow-700 border-yellow-200",

        leave: isDark
            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
            : "bg-blue-100 text-blue-700 border-blue-200",
    };

    const summaryCards = [
        { label: "Total Employees", value: summary.total },
        { label: "Marked", value: summary.marked },
        { label: "Unmarked", value: summary.unmarked },
        { label: "Present", value: summary.present },
        { label: "Absent", value: summary.absent },
        { label: "Half Day", value: summary.halfDay },
        { label: "On Leave", value: summary.leave },
    ];

    // Loading skeleton
    if (loading) {
        return (
            <div className={`min-h-screen p-5 md:p-7 ${theme.container}`}>
                <div className="animate-pulse space-y-6">

                    <div className={`h-8 w-64 rounded ${theme.secondary}`} />

                    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-4">
                        {Array.from({ length: 7 }).map((_, i) => (
                            <div
                                key={i}
                                className={`h-24 rounded-xl border ${theme.card}`}
                            />
                        ))}
                    </div>

                    <div className={`h-28 rounded-xl ${theme.secondary}`} />

                    <div className={`border rounded-xl p-5 space-y-4 ${theme.card}`}>
                        {Array.from({ length: 7 }).map((_, i) => (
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
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Mark Attendance
                    </h1>

                    <p className={`text-sm mt-1 ${theme.muted}`}>
                        Add or update daily employee attendance.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => markAll("present")}
                        className={`px-4 py-2.5 rounded-lg text-sm font-medium ${theme.secondary}`}
                    >
                        Mark All Present
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={saving || employees.length === 0}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-black text-white dark:bg-white dark:text-black disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Attendance"}
                    </button>
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-7">
                {summaryCards.map(card => (
                    <div
                        key={card.label}
                        className={`border rounded-xl p-4 ${theme.card}`}
                    >
                        <p className={`text-xs ${theme.muted}`}>
                            {card.label}
                        </p>

                        <h2 className="text-2xl font-bold mt-2 tabular-nums">
                            {card.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Date and Filters */}
            <div className={`border rounded-xl p-4 md:p-5 mb-6 ${theme.card}`}>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <h2 className="font-semibold">
                        Attendance Settings
                    </h2>

                    <span className={`text-xs ${theme.muted}`}>
                        {summary.marked} of {summary.total} employees marked
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

                    <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none ${theme.input}`}
                    />

                    <input
                        type="text"
                        placeholder="Search employee name or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none ${theme.input}`}
                    />

                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none ${theme.input}`}
                    >
                        <option value="all">All Employees</option>
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="half day">Half Day</option>
                        <option value="leave">Leave</option>
                        <option value="unmarked">Unmarked</option>
                    </select>

                </div>

                {/* Quick status actions */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {STATUSES.map(item => (
                        <button
                            key={item}
                            onClick={() => markAll(item)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium capitalize border ${statusStyle[item]}`}
                        >
                            Mark All {item}
                        </button>
                    ))}
                </div>
            </div>

            {/* Messages */}
            {error && (
                <div className={`mb-4 p-3 rounded-lg text-sm ${isDark
                    ? "bg-red-500/10 text-red-400"
                    : "bg-red-50 text-red-600"
                    }`}>
                    {error}
                </div>
            )}

            {success && (
                <div className={`mb-4 p-3 rounded-lg text-sm ${isDark
                    ? "bg-green-500/10 text-green-400"
                    : "bg-green-50 text-green-700"
                    }`}>
                    {success}
                </div>
            )}

            {/* Employee Attendance Table */}
            <div className={`border rounded-xl overflow-hidden ${theme.card}`}>

                <div className="p-4 md:p-5 flex justify-between items-center gap-3">
                    <div>
                        <h2 className="font-semibold">
                            Employee Attendance List
                        </h2>

                        <p className={`text-xs mt-1 ${theme.muted}`}>
                            {filteredEmployees.length} employees found
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left whitespace-nowrap">

                        <thead className={theme.tableHead}>
                            <tr>
                                <th className="px-5 py-4">#</th>
                                <th className="px-5 py-4">Employee</th>
                                <th className="px-5 py-4">Email</th>
                                <th className="px-5 py-4">Attendance Status</th>
                                <th className="px-5 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEmployees.length > 0 ? (
                                filteredEmployees.map((employee, index) => {
                                    const record = attendance.find(
                                        item =>
                                            item.employeeId === String(employee._id)
                                    );

                                    const fullName = employee.name;

                                    return (
                                        <tr
                                            key={employee._id}
                                            className={`border-t ${theme.tableRow}`}
                                        >
                                            <td className={`px-5 py-4 ${theme.muted}`}>
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold uppercase ${theme.secondary}`}>
                                                        {fullName.charAt(0)}
                                                    </div>

                                                    <div>
                                                        <p className="font-medium">
                                                            {fullName}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className={`px-5 py-4 ${theme.muted}`}>
                                                {employee.email || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {record?.status ? (
                                                    <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold capitalize border ${statusStyle[record.status]}`}>
                                                        {record.status}
                                                    </span>
                                                ) : (
                                                    <span className={`text-xs ${theme.muted}`}>
                                                        Not marked
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-5 py-4">
                                                <select
                                                    value={record?.status || ""}
                                                    onChange={e =>
                                                        updateStatus(
                                                            String(employee._id),
                                                            e.target.value
                                                        )
                                                    }
                                                    className={`border rounded-lg px-3 py-2 text-sm outline-none ${theme.input}`}
                                                >
                                                    <option value="">
                                                        Select Status
                                                    </option>

                                                    {STATUSES.map(item => (
                                                        <option
                                                            key={item}
                                                            value={item}
                                                        >
                                                            {item.charAt(0).toUpperCase() + item.slice(1)}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className={`text-center py-14 ${theme.muted}`}
                                    >
                                        <div className="text-3xl mb-2">▦</div>

                                        <p className="font-medium">
                                            No employees found
                                        </p>

                                        <p className="text-xs mt-1">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                {/* Footer */}
                <div className={`border-t p-4 flex flex-col sm:flex-row justify-between items-center gap-3 ${isDark ? "border-gray-800" : "border-gray-100"}`}>
                    <p className={`text-xs ${theme.muted}`}>
                        Attendance date: {selectedDate}
                    </p>

                    <button
                        onClick={handleSave}
                        disabled={saving || employees.length === 0}
                        className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold bg-black text-white dark:bg-white dark:text-black disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Attendance"}
                    </button>
                </div>
            </div>
        </div>
    );
}
