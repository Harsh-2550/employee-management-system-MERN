import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { handleDeleteDepartment, handleGetDepartments } from "../../api/database";
import { usetheme } from "../../context/ThemeContext";

export default function Departments() {
    const [departments, setDepartment] = useState([]);
    const [depLoading, setDepLoading] = useState(true);
    const navigate = useNavigate();
    const { isDark } = usetheme();

    useEffect(() => {
        handleGetDepartments()
            .then((response) => {
                if (response.success) {
                    setDepartment(response.data);
                }
            })
            .catch((error) => {
                console.log("Error: ", error);
            })
            .finally(() => {
                setDepLoading(false);
            })
    }, []);

    // ✅ DELETE FUNCTION ADDED
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete?");
        if (!confirmDelete) return;

        handleDeleteDepartment(id)
            .then((response) => {
                if (response.success) {
                    setDepartment(departments.filter((dep) => dep._id !== id));
                }
            })
            .catch((error) => {
                console.log(error.response?.message);
            });
    };

    // ✅ EDIT FUNCTION ADDED
    const handleEdit = (id) => {
        navigate(`/admin/departments/add/${id}`);
    }

    return (
        <>
            {depLoading ? (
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
                                Manage Departments
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Manage departments information and organizational details.
                            </p>
                        </div>

                        <Link
                            to="/admin/departments/add"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        >
                            <span className="text-lg leading-none">+</span>
                            Add Department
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
                                    <th className="px-5 py-4">Name</th>
                                    <th className="px-5 py-4">Descrtionip</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {departments.map((dept, index) => (
                                    <tr
                                        key={dept._id}
                                        className={`border-b transition-colors ${isDark
                                            ? "border-gray-800 hover:bg-gray-900"
                                            : "border-gray-100 hover:bg-gray-50"
                                            }`}
                                    >
                                        {/* Index */}
                                        <td className="px-5 py-4 text-gray-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </td>
                                        
                                        {/* Name */}
                                        <td className="px-5 py-4 capitalize">
                                            <span className={`font-medium ${isDark ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                {dept.name || "N/A"}
                                            </span>
                                        </td>

                                        {/* Description */}
                                        <td className="px-5 py-4 capitalize">
                                            <span className={`font-medium ${isDark ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                {dept.description || "N/A"}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(dept._id)}
                                                    title="Edit Employee"
                                                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${isDark
                                                        ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                                                        : "text-gray-600 hover:bg-gray-200 hover:text-black"
                                                        }`}
                                                >
                                                    <FaEdit size={14} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(dept._id)}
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
                        {departments.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-5 py-16">
                                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${isDark ? "bg-gray-800" : "bg-gray-100"
                                    }`}>
                                    <FaUsers className="text-2xl text-gray-400" />
                                </div>

                                <h4 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"
                                    }`}>
                                    No Departments Found
                                </h4>

                                <p className="mt-1 text-sm text-gray-400">
                                    Start building your team by adding your first department.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {departments.length > 0 && (
                        <div className={`border-t px-5 py-4 ${isDark
                            ? "border-gray-800 bg-gray-900"
                            : "border-gray-100 bg-gray-50"
                            }`}>
                            <p className="text-xs text-gray-400">
                                Total departments: <span className="font-semibold text-current">{departments.length}</span>
                            </p>
                        </div>
                    )}
                </div>
            )}
        </>
    );
};