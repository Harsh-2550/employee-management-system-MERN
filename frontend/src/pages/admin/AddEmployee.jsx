import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { handleCreateEmployee, handleGetDepartmentById, handleGetDepartments, handlegetEmployeeById, handleUpdateEmployeeById } from "../../api/database";
import { usetheme } from "../../context/ThemeContext";

const AddEmployee = () => {
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        designation: "",
        joiningDate: ""
    });
    const [department, setdepartment] = useState([]);

    const param = useParams();
    const id = param.id;

    const navigate = useNavigate();
    const handleButton = (e) => {
        navigate("/admin/employees");
    };

    const { isDark } = usetheme();

    const handlesubmit = async (e) => {
        e.preventDefault();

        if (id) {
            handleUpdateEmployeeById(id, employee)
                .then((response) => {
                    if (response.success) {
                        navigate("/admin/employees");
                    }
                })
                .catch((error) => {
                    console.log("update employee Error: ", error);
                });

            return;
        }

        handleCreateEmployee(employee)
            .then((response) => {
                if (response.success) {
                    navigate("/admin/employees");
                }
            })
            .catch((error) => {
                console.log("Add new employee Error: ", error);
            });
    };


    useEffect(() => {

        handleGetDepartments()
            .then((response) => {
                if (response.success) {
                    setdepartment(response.data);
                }
            })
            .catch((error) => {
                console.log("Error: ", error);
            });

        if (id) {
            handlegetEmployeeById(id)
                .then((response) => {
                    if (response.success) {
                        setEmployee({
                            ...employee,
                            name: response.users.name,
                            email: response.users.email,
                            department: response.users.department,
                            designation: response.users.designation,
                            joiningDate: response.users.joiningDate.split('T')[0]
                        });
                    }
                })
                .catch((error) => {
                    console.log("fetch employee by id Error: ", error);
                    navigate('/admin/employees');
                });
        }
    }, [])

    console.log(employee, department);

    return (

        <div className={`max-w-3xl mx-auto rounded-2xl shadow-xl shadow-black/5 overflow-hidden ${isDark
            ? "bg-gray-950 border-gray-800 text-gray-200"
            : "bg-white border border-gray-200"
            }`}>

            {/* Header */}
            <div className={`px-8 py-6 border-b ${isDark
                ? "border-gray-800 bg-gray-950"
                : "border-gray-200 bg-gray-50"
                }`}>
                <h3 className={`text-2xl font-bold tracking-tight ${isDark
                    ? "text-gray-200    "
                    : "text-gray-900"
                    }`}>
                    {id ? "Update Employee" : "Add Employee"}
                </h3>
                <p className={`text-sm mt-1 ${isDark
                    ? "text-gray-300"
                    : "text-gray-500"
                    }`}>
                    {id
                        ? "Update employee information and details."
                        : "Enter the employee details to create a new record."}
                </p>
            </div>

            <form onSubmit={handlesubmit} className="p-8">

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

                    {/* Employee Name */}
                    <div>
                        <label className={`block text-sm font-semibol mb-2 ${isDark
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}>
                            Employee Name
                        </label>
                        <input
                            type="text"
                            value={employee.name}
                            onChange={(e) =>
                                setEmployee(prev => ({
                                    ...prev,
                                    name: e.target.value
                                }))
                            }
                            placeholder="Enter employee name"
                            className={`w-full px-4 py-3  rounded-xl text-sm  outline-none transition-all  focus:ring-2  ${isDark
                                ? "bg-gray-950 border border-gray-800 focus:ring-white/10 focus:bg-black focus:border-white text-gray-100"
                                : "bg-gray-50 border border-gray-200 focus:ring-black/10 focus:bg-white focus:border-black text-gray-900"
                                }`}
                        />
                    </div>

                    {/* Employee Email */}
                    <div>
                        <label className={`block text-sm font-semibol mb-2 ${isDark
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}>
                            Employee Email
                        </label>
                        <input
                            type="email"
                            value={employee.email}
                            onChange={(e) =>
                                setEmployee(prev => ({
                                    ...prev,
                                    email: e.target.value
                                }))
                            }
                            placeholder="Enter employee email"
                            className={`w-full px-4 py-3  rounded-xl text-sm  outline-none transition-all  focus:ring-2  ${isDark
                                ? "bg-gray-950 border border-gray-800 focus:ring-white/10 focus:bg-black focus:border-white text-gray-100"
                                : "bg-gray-50 border border-gray-200 focus:ring-black/10 focus:bg-white focus:border-black text-gray-900"
                                }`}
                        />
                    </div>

                    {/* Department */}
                    <div>
                        <label className={`block text-sm font-semibol mb-2 ${isDark
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}>
                            Employee Department
                        </label>
                        <select
                            value={employee.department}
                            onChange={(e) =>
                                setEmployee(prev => ({
                                    ...prev,
                                    department: e.target.value
                                }))
                            }
                            className={`w-full px-4 py-3  rounded-xl text-sm  outline-none transition-all  focus:ring-2  ${isDark
                                ? "bg-gray-950 border border-gray-800 focus:ring-white/10 focus:bg-black focus:border-white text-gray-100"
                                : "bg-gray-50 border border-gray-200 focus:ring-black/10 focus:bg-white focus:border-black text-gray-900"
                                }`}
                        >
                            <option value="">Select department</option>
                            {department.map((dep) => (
                                <option key={dep._id} value={dep._id}>
                                    {dep.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Designation */}
                    <div>
                        <label className={`block text-sm font-semibol mb-2 ${isDark
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}>
                            Employee Designation
                        </label>
                        <input
                            type="text"
                            value={employee.designation}
                            onChange={(e) =>
                                setEmployee(prev => ({
                                    ...prev,
                                    designation: e.target.value
                                }))
                            }
                            placeholder="e.g. Software Developer"
                            className={`w-full px-4 py-3  rounded-xl text-sm  outline-none transition-all  focus:ring-2  ${isDark
                                ? "bg-gray-950 border border-gray-800 focus:ring-white/10 focus:bg-black focus:border-white text-gray-100"
                                : "bg-gray-50 border border-gray-200 focus:ring-black/10 focus:bg-white focus:border-black text-gray-900"
                                }`}
                        />
                    </div>

                    {/* Joining Date */}
                    <div className="md:col-span-2">
                        <label className={`block text-sm font-semibol mb-2 ${isDark
                            ? "text-gray-300"
                            : "text-gray-700"
                            }`}>
                            Employee Joining Date
                        </label>
                        <input
                            type="date"
                            value={employee.joiningDate}
                            onChange={(e) =>
                                setEmployee(prev => ({
                                    ...prev,
                                    joiningDate: e.target.value
                                }))
                            }
                            onClick={(e) => e.currentTarget.showPicker()}
                            className={`w-full px-4 py-3  rounded-xl text-sm  outline-none transition-all  focus:ring-2  ${isDark
                                ? "bg-gray-950 border border-gray-800 focus:ring-white/10 focus:bg-black focus:border-white text-gray-100"
                                : "bg-gray-50 border border-gray-200 focus:ring-black/10 focus:bg-white focus:border-black text-gray-900"
                                }`}
                        />
                    </div>

                </div>

                {/* Footer Buttons */}
                <div className={`flex flex-col-reverse sm:flex-row justify-end gap-3 mt-10 pt-6 border-t ${isDark
                    ? "border-gray-800"
                    : "border-gray-200"
                    }`}>

                    <button
                        type="button"
                        onClick={handleButton}
                        className={`px-6 py-3 rounded-xl border transition-all duration-200 ${isDark
                            ? "border-gray-300 text-gray-300 text-sm font-semibold hover:bg-gray-900 hover:border-gray-400"
                            : "border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-100 hover:border-gray-400"
                            }`}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className={`px-7 py-3 rounded-xl text-sm font-semibold active:scale-[0.98] shadow-lg shadow-black/10 transition-all duration-200 ${isDark
                            ? "bg-white text-black hover:bg-gray-200"
                            : "bg-black text-white hover:bg-gray-800"
                            }`}
                    >
                        {id ? "Save Changes" : "Add Employee"}
                    </button>

                </div>
            </form>
        </div>

    );
};

export default AddEmployee;
