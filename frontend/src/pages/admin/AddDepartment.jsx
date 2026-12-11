import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { handleAddDepartment, handleGetDepartmentById, handleUpdateDepartmentById } from "../../api/database";
import { usetheme } from "../../context/ThemeContext";

const AddDepartment = () => {
    const [department, setdepartment] = useState({
        dep_name: "",
        description: ""
    });
    const param = useParams();
    const id = param.id;
    const { isDark } = usetheme();

    const navigate = useNavigate();
    const handleButton = (e) => {
        navigate("/admin/departments");
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        if (!department.dep_name) {
            alert("Department name is required");
            return;
        }

        const data = {
            name: department.dep_name,
            description: department.description
        };

        if (id) {
            handleUpdateDepartmentById(id, data)
                .then((response) => {
                    if (response.success) {
                        navigate("/admin/departments");
                    }
                })
                .catch((error) => {
                    console.log("update department Error: ", error);
                });

            return;
        }

        handleAddDepartment(data)
            .then((response) => {
                if (response.success) {
                    navigate("/admin/departments");
                }
            })
            .catch((error) => {
                console.log("Add new department Error: ", error);
            });
    };


    useEffect(() => {
        if (id) {
            handleGetDepartmentById(id)
                .then((response) => {
                    if (response.success) {
                        setdepartment({ ...department, dep_name: response.data.name, description: response.data.description });
                    }
                })
                .catch((error) => {
                    console.log("fetch department by id Error: ", error);
                    navigate('/admin/departments');
                });
        }
    }, [])

    return (

        <div className={`max-w-2xl mx-auto rounded-2xl border shadow-xl shadow-black/5 overflow-hidden transition-colors duration-300 ${isDark
                ? "bg-gray-900 border-gray-700"
                : "bg-white border-gray-200"
            }`}>

            {/* Header */}
            <div className={`px-8 py-6 border-b ${isDark
                    ? "bg-gray-800 border-gray-700"
                    : "bg-gray-50 border-gray-200"
                }`}>
                <h3 className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"
                    }`}>
                    {id ? "Update Department" : "Add Department"}
                </h3>

                <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"
                    }`}>
                    {id
                        ? "Update your department information and description."
                        : "Create a new department for your organization."}
                </p>
            </div>

            <form onSubmit={handlesubmit} className="p-8 space-y-6">

                {/* Department Name */}
                <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDark ? "text-gray-200" : "text-gray-700"
                        }`}>
                        Department Name
                    </label>

                    <input
                        type="text"
                        name="dep_name"
                        value={department.dep_name}
                        onChange={(e) =>
                            setdepartment(prev => ({
                                ...prev,
                                dep_name: e.target.value
                            }))
                        }
                        placeholder="e.g. IT, HR, Development"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 ${isDark
                                ? "bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:bg-gray-800 focus:border-white focus:ring-2 focus:ring-white/10"
                                : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-black focus:ring-2 focus:ring-black/10"
                            }`}
                    />
                </div>

                {/* Description */}
                <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDark ? "text-gray-200" : "text-gray-700"
                        }`}>
                        Department Description
                    </label>

                    <textarea
                        rows="5"
                        name="description"
                        value={department.description}
                        onChange={(e) =>
                            setdepartment(prev => ({
                                ...prev,
                                description: e.target.value
                            }))
                        }
                        placeholder="Write a brief description about this department..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none transition-all duration-200 ${isDark
                                ? "bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-white focus:ring-2 focus:ring-white/10"
                                : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-black focus:ring-2 focus:ring-black/10"
                            }`}
                    />

                    <p className={`text-xs mt-2 text-right ${isDark ? "text-gray-500" : "text-gray-400"
                        }`}>
                        Briefly explain the department's responsibilities.
                    </p>
                </div>

                {/* Footer Buttons */}
                <div className={`flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t ${isDark ? "border-gray-700" : "border-gray-200"
                    }`}>

                    <button
                        type="button"
                        onClick={handleButton}
                        className={`px-6 py-3 rounded-xl border text-sm font-semibold transition-all duration-200 ${isDark
                                ? "border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                                : "border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400"
                            }`}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className={`px-7 py-3 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${isDark
                                ? "bg-white text-black hover:bg-gray-200"
                                : "bg-black text-white hover:bg-gray-800"
                            }`}
                    >
                        {id ? "Save Changes" : "Add Department"}
                    </button>
                </div>

            </form>
        </div>

    );
};

export default AddDepartment;
