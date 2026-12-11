import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleDeleteEmployeeById, handlegetEmployees } from "../../api/database";
import { usetheme } from "../../context/ThemeContext";
import { FaEdit, FaTrash, FaCalendar, FaUsers } from "react-icons/fa";

export default function Employees() {
    const [employees, setEmployee] = useState([]);
    const [empLoading, setEmpLoading] = useState(true);
    const navigate = useNavigate();
    const { isDark } = usetheme()

    useEffect(() => {
        handlegetEmployees()
            .then((response) => {
                if (response.success) {
                    setEmployee(response.users);
                }
            })
            .catch((error) => {
                console.log("Error: ", error);
            })
            .finally(() => {
                setEmpLoading(false);
            })
    }, []);

    // ✅ DELETE FUNCTION ADDED
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete?");
        if (!confirmDelete) return;

        handleDeleteEmployeeById(id)
            .then((response) => {
                if (response.success) {
                    setEmployee(employees.filter((dep) => dep._id !== id));
                }
            })
            .catch((error) => {
                console.log(error.response?.message);
            });
    };

    // ✅ EDIT FUNCTION ADDED
    const handleEdit = (id) => {
        navigate(`/admin/employees/add/${id}`);
    }

    return (
        <>
            {empLoading ? (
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
                                Manage Employees
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Manage employee information and organizational details.
                            </p>
                        </div>

                        <Link
                            to="/admin/employees/add"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        >
                            <span className="text-lg leading-none">+</span>
                            Add Employee
                        </Link>
                    </div>

                    {/* Employee Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full whitespace-nowrap text-left">

                            <thead>
                                <tr className={`text-xs font-bold uppercase tracking-wider ${isDark
                                        ? "bg-gray-900 text-gray-400"
                                        : "bg-gray-50 text-gray-500"
                                    }`}>
                                    <th className="px-5 py-4">#</th>
                                    <th className="px-5 py-4">Employee</th>
                                    <th className="px-5 py-4">Department</th>
                                    <th className="px-5 py-4">Designation</th>
                                    <th className="px-5 py-4">Joining Date</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {employees.map((emp, index) => (
                                    <tr
                                        key={emp._id}
                                        className={`border-b transition-colors ${isDark
                                                ? "border-gray-800 hover:bg-gray-900"
                                                : "border-gray-100 hover:bg-gray-50"
                                            }`}
                                    >
                                        {/* Index */}
                                        <td className="px-5 py-4 text-gray-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </td>

                                        {/* Employee Name */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${isDark
                                                        ? "bg-gray-800 text-white"
                                                        : "bg-gray-100 text-gray-800"
                                                    }`}>
                                                    {emp.name?.charAt(0)?.toUpperCase() || "U"}
                                                </div>

                                                <div>
                                                    <p className={`font-semibold ${isDark ? "text-gray-100" : "text-gray-900"
                                                        }`}>
                                                        {emp.name}
                                                    </p>
                                                    <p className="mt-0.5 text-xs text-gray-400">
                                                        Employee Email: {emp.email || "N/A"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Department */}
                                        <td className="px-5 py-4">
                                            <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${isDark
                                                    ? "bg-gray-800 text-gray-300"
                                                    : "bg-gray-100 text-gray-700"
                                                }`}>
                                                {emp.department.name || "N/A"}
                                            </span>
                                        </td>

                                        {/* Designation */}
                                        <td className="px-5 py-4">
                                            <span className={`font-medium ${isDark ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                {emp.designation || "N/A"}
                                            </span>
                                        </td>

                                        {/* Joining Date */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                <FaCalendar className="text-gray-400" size={13} />
                                                <span className="text-xs font-medium">
                                                    {emp.joiningDate
                                                        ? new Date(emp.joiningDate).toLocaleDateString(
                                                            "en-GB",
                                                            {
                                                                day: "2-digit",
                                                                month: "short",
                                                                year: "numeric",
                                                                timeZone: "UTC"
                                                            }
                                                        )
                                                        : "N/A"
                                                    }
                                                </span>
                                            </div>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(emp._id)}
                                                    title="Edit Employee"
                                                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${isDark
                                                            ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                                                            : "text-gray-600 hover:bg-gray-200 hover:text-black"
                                                        }`}
                                                >
                                                    <FaEdit size={14} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(emp._id)}
                                                    title="Delete Employee"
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
                        {employees.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-5 py-16">
                                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${isDark ? "bg-gray-800" : "bg-gray-100"
                                    }`}>
                                    <FaUsers className="text-2xl text-gray-400" />
                                </div>

                                <h4 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"
                                    }`}>
                                    No Employees Found
                                </h4>

                                <p className="mt-1 text-sm text-gray-400">
                                    Start building your team by adding your first employee.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {employees.length > 0 && (
                        <div className={`border-t px-5 py-4 ${isDark
                                ? "border-gray-800 bg-gray-900"
                                : "border-gray-100 bg-gray-50"
                            }`}>
                            <p className="text-xs text-gray-400">
                                Total employees: <span className="font-semibold text-current">{employees.length}</span>
                            </p>
                        </div>
                    )}
                </div>

            )}
        </>
    );
};