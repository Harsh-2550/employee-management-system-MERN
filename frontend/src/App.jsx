import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./utils/ProtectedRoute";
import Layout from "./pages/Layout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import AddEmployee from "./pages/admin/AddEmployee";
import Departments from "./pages/admin/Departments";
import AddDepartment from "./pages/admin/AddDepartment";
import Leaves from "./pages/Leaves";
import Notices from "./pages/Notices";
import AddNotice from "./pages/admin/AddNotice";
import Salary from "./pages/admin/Salary";
import AddSalary from "./pages/admin/AddSalary";
import Complaints from "./pages/Complaints";
import Profile from "./pages/Profile";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import AddLeave from "./pages/AddLeave";
import EmployeeSalary from "./pages/employee/Salary";
import EmployeeComplaints from "./pages/Complaints";
import AddComplaint from "./pages/AddComplaint";
import AdminAttendence from "./pages/admin/AdminAttendence";
import AddAttendence from "./pages/admin/AddAttendence";
import EmployeeAttendance from "./pages/employee/EmployeeAttendence";

function App() {
    return (
        <Routes>

                    {/* Public Routes */}
            <Route path="/login" element={<Login />} />

                    {/* Home Redirect */}
            <Route path="/" element={<HomePage />} />

                    {/* Admin Routes */}
            <Route element={<ProtectedRoute role="admin" />}>
                <Route path="/admin" element={<Layout />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    {/* emplaoyee management */}
                    <Route path="employees" element={<Employees />} />
                    <Route path="employees/add/:id?" element={<AddEmployee />} />
                    {/* department management */}
                    <Route path="departments" element={<Departments />} />
                    <Route path="departments/add/:id?" element={<AddDepartment />} />
                    {/* leave management */}
                    <Route path="leaves" element={<Leaves />} />
                    <Route path="leaves/add/:id" element={<AddLeave />} />
                    {/* notice management */}
                    <Route path="notices" element={<Notices />} />
                    <Route path="notices/add/:id?" element={<AddNotice />} />
                    {/* payroll management */}
                    <Route path="salary" element={<Salary />} />
                    <Route path="salary/add/:id?" element={<AddSalary />} />
                    {/* complaint management */}
                    <Route path="complaints" element={<Complaints />} />
                    {/* attendence management */}
                    <Route path="attendences" element={<AdminAttendence />} />
                    <Route path="attendences/add" element={<AddAttendence />} />
                    {/* profile management */}
                    <Route path="profile" element={<Profile />} />
                </Route>
            </Route>

                    {/* Employee Routes */}
            <Route element={<ProtectedRoute role="employee" />}>
                <Route path="/employee" element={<Layout />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<EmployeeDashboard />} />
                    <Route path="leaves" element={<Leaves />} />
                    <Route path="leaves/add/:id?" element={<AddLeave />} />
                    <Route path="salary" element={<EmployeeSalary />} />
                    <Route path="notices" element={<Notices />} />
                    <Route path="complaints" element={<EmployeeComplaints />} />
                    <Route path="complaints/add/:id?" element={<AddComplaint />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="attendences" element={<EmployeeAttendance />} />
                </Route>
            </Route>

                    {/* Not Found */}
            <Route path="/unathorized" element={<h1>404 - Page Not Found</h1>} />
            <Route path="*" element={<Navigate to="/unathorized" replace />} />

        </Routes>
    );
}

export default App;
