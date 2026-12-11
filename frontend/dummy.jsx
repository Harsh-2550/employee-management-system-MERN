import {
  FaUsers,
  FaBuilding,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaEllipsisH,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaUserPlus,
  FaCalendarAlt,
  FaBell
} from "react-icons/fa";

import { usetheme } from "../../context/ThemeContext";
import { useEffect, useState } from "react";
import { handlegetDashboardStat } from "../../api/database";

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isDark } = usetheme();

  async function handleLoadOverview() {
    console.log("api calling...")
    try {
      await handlegetDashboardStat()
        .then((response) => {
          if (response.success) {
            setOverview(response.date);
            console.log("api called", response.data);
          }
        })
        .catch((error) => {
          console.log("Error: ", error);
        })
        .finally(() => {
          setLoading(false);
        })
    } catch (error) {
      console.log("Eror: ", error);
    }
  }

  useEffect(() => {
    handleLoadOverview();
  }, []);

  const data = overview || {};

  console.log(data, overview);

  const stats = [
    {
      title: "Total Employees",
      value: data.totalEmployees ?? 0,
      change: "+12.5%",
      positive: true,
      icon: <FaUsers />,
      color: "blue"
    },
    {
      title: "Departments",
      value: data.totalDepartments ?? 0,
      change: "+2.4%",
      positive: true,
      icon: <FaBuilding />,
      color: "purple"
    },
    {
      title: "Pending Leaves",
      value: data.pendingLeaves ?? 0,
      change: "-4.3%",
      positive: true,
      icon: <FaCalendarCheck />,
      color: "orange"
    },
    {
      title: "Monthly Payroll",
      value: "₹18.5L",
      change: "+8.2%",
      positive: true,
      icon: <FaMoneyBillWave />,
      color: "green"
    }
  ];

  const leaves = [
    {
      name: "Rahul Sharma",
      department: "Development",
      type: "Casual Leave",
      date: "Dec 05 - Dec 07",
      status: "Pending",
      initials: "RS"
    },
    {
      name: "Priya Verma",
      department: "Design",
      type: "Sick Leave",
      date: "Dec 06 - Dec 08",
      status: "Approved",
      initials: "PV"
    },
    {
      name: "Amit Kumar",
      department: "Marketing",
      type: "Paid Leave",
      date: "Dec 08 - Dec 09",
      status: "Pending",
      initials: "AK"
    },
    {
      name: "Sneha Singh",
      department: "HR",
      type: "Emergency Leave",
      date: "Dec 10 - Dec 11",
      status: "Rejected",
      initials: "SS"
    }
  ];

  const activities = [
    {
      title: "New employee joined",
      description: "Rahul Sharma joined Development",
      time: "10 minutes ago",
      icon: <FaUserPlus />,
      color: "blue"
    },
    {
      title: "Leave request submitted",
      description: "Priya Verma submitted a leave request",
      time: "1 hour ago",
      icon: <FaCalendarAlt />,
      color: "orange"
    },
    {
      title: "Payroll processed",
      description: "November payroll has been processed",
      time: "Yesterday",
      icon: <FaMoneyBillWave />,
      color: "green"
    },
    {
      title: "New notice published",
      description: "December holiday schedule published",
      time: "Yesterday",
      icon: <FaBell />,
      color: "purple"
    }
  ];

  const card = isDark
    ? "bg-gray-800 border-gray-700"
    : "bg-white border-gray-100";

  const muted = isDark ? "text-gray-400" : "text-gray-500";
  const heading = isDark ? "text-white" : "text-gray-900";

  const iconColors = {
    blue: "bg-blue-500/10 text-blue-500",
    purple: "bg-purple-500/10 text-purple-500",
    orange: "bg-orange-500/10 text-orange-500",
    green: "bg-green-500/10 text-green-500"
  };

  const statusColors = {
    Pending: "bg-yellow-500/10 text-yellow-500",
    Approved: "bg-green-500/10 text-green-500",
    Rejected: "bg-red-500/10 text-red-500"
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="space-y-7 animate-pulse">

        <div className="h-10 w-64 rounded-lg bg-gray-300/30" />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(item => (
            <div
              key={item}
              className={`h-32 rounded-2xl border ${card}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className={`xl:col-span-2 h-80 rounded-2xl border ${card}`} />
          <div className={`h-80 rounded-2xl border ${card}`} />
        </div>

        <div className={`h-72 rounded-2xl border ${card}`} />

      </div>
    );
  }

  return (
    <div className="space-y-7">

      <div>{overview?.totalEmployees}</div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-bold ${heading}`}>
            Dashboard Overview
          </h1>
          <p className={`text-sm mt-1 ${muted}`}>
            Welcome back! Here's what's happening in your organization.
          </p>
        </div>

        <div className={`flex items-center gap-2 border rounded-xl px-4 py-2 text-sm ${card} ${heading}`}>
          <FaCalendarAlt className={muted} />
          December 2026
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats?.map((item, index) => (
          <div
            key={index}
            className={`border rounded-2xl p-5 shadow-sm ${card}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className={`text-sm font-medium ${muted}`}>
                  {item.title}
                </p>
                <h2 className={`text-3xl font-bold mt-3 ${heading}`}>
                  {item.value}
                </h2>
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${iconColors[item.color]}`}>
                {item.icon}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 text-xs">
              <span className={`flex items-center gap-1 font-semibold ${item.positive ? "text-green-500" : "text-red-500"}`}>
                {item.positive ? <FaArrowUp /> : <FaArrowDown />}
                {item.change}
              </span>
              <span className={muted}>from last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Employee Statistics */}
        <div className={`xl:col-span-2 border rounded-2xl p-6 ${card}`}>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className={`font-bold text-lg ${heading}`}>
                Employee Overview
              </h3>
              <p className={`text-sm mt-1 ${muted}`}>
                Employee distribution across the organization
              </p>
            </div>
            <button className={`p-2 rounded-lg ${muted}`}>
              <FaEllipsisH />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            {/* Donut-style visual */}
            <div className="flex justify-center">
              <div
                className="w-48 h-48 rounded-full flex items-center justify-center"
                style={{
                  background: "conic-gradient(#3b82f6 0% 45%, #a855f7 45% 70%, #f59e0b 70% 88%, #22c55e 88% 100%)"
                }}
              >
                <div className={`w-32 h-32 rounded-full flex flex-col items-center justify-center ${isDark ? "bg-gray-800" : "bg-white"}`}>
                  <span className={`text-3xl font-bold ${heading}`}>248</span>
                  <span className={`text-xs ${muted}`}>Employees</span>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-5">
              {[
                { name: "Development", count: 112, color: "bg-blue-500", percent: "45%" },
                { name: "Design", count: 62, color: "bg-purple-500", percent: "25%" },
                { name: "Marketing", count: 45, color: "bg-orange-500", percent: "18%" },
                { name: "HR & Others", count: 29, color: "bg-green-500", percent: "12%" }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                      <span className={heading}>{item.name}</span>
                    </div>
                    <span className={`font-semibold ${heading}`}>
                      {item.count} ({item.percent})
                    </span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: item.percent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Summary */}
        <div className={`border rounded-2xl p-6 ${card}`}>
          <h3 className={`font-bold text-lg ${heading}`}>
            Attendance Summary
          </h3>
          <p className={`text-sm mt-1 ${muted}`}>
            Today's employee attendance
          </p>

          <div className="mt-7 space-y-6">
            {[
              { label: "Present", count: 210, percent: "85%", color: "bg-green-500" },
              { label: "Absent", count: 18, percent: "7%", color: "bg-red-500" },
              { label: "On Leave", count: 12, percent: "5%", color: "bg-orange-500" },
              { label: "Late Arrival", count: 8, percent: "3%", color: "bg-blue-500" }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className={muted}>{item.label}</span>
                  <span className={`font-semibold ${heading}`}>
                    {item.count}
                  </span>
                </div>
                <div className={`h-2 rounded-full ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: item.percent }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-7 pt-5 border-t ${isDark ? "border-gray-700" : "border-gray-100"}`}>
            <p className={`text-xs ${muted}`}>Overall attendance rate</p>
            <h2 className="text-3xl font-bold text-green-500 mt-1">85%</h2>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Recent Leave Requests */}
        <div className={`xl:col-span-2 border rounded-2xl p-6 ${card}`}>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className={`text-lg font-bold ${heading}`}>
                Recent Leave Requests
              </h3>
              <p className={`text-sm mt-1 ${muted}`}>
                Latest employee leave applications
              </p>
            </div>
            <button className="text-sm font-semibold text-blue-500 hover:text-blue-600">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650] text-left">
              <thead>
                <tr className={`text-xs uppercase ${muted} border-b ${isDark ? "border-gray-700" : "border-gray-100"}`}>
                  <th className="py-3 font-semibold">Employee</th>
                  <th className="py-3 font-semibold">Leave Type</th>
                  <th className="py-3 font-semibold">Date</th>
                  <th className="py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map((leave, index) => (
                  <tr
                    key={index}
                    className={`border-b last:border-0 ${isDark ? "border-gray-700" : "border-gray-100"}`}
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center text-xs font-bold">
                          {leave.initials}
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${heading}`}>
                            {leave.name}
                          </p>
                          <p className={`text-xs ${muted}`}>
                            {leave.department}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={`text-sm ${muted}`}>{leave.type}</td>
                    <td className={`text-sm ${muted}`}>{leave.date}</td>
                    <td>
                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusColors[leave.status]}`}>
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activities */}
        <div className={`border rounded-2xl p-6 ${card}`}>
          <h3 className={`text-lg font-bold ${heading}`}>
            Recent Activities
          </h3>
          <p className={`text-sm mt-1 ${muted}`}>
            Latest organization updates
          </p>

          <div className="mt-6 space-y-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex gap-3">
                <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${iconColors[activity.color]}`}>
                  {activity.icon}
                </div>
                <div className="min-w-0">
                  <p className={`text-sm font-semibold ${heading}`}>
                    {activity.title}
                  </p>
                  <p className={`text-xs mt-1 ${muted}`}>
                    {activity.description}
                  </p>
                  <p className={`text-[11px] mt-2 ${muted}`}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}




// import {
//   FaUsers,
//   FaBuilding,
//   FaCalendarCheck,
//   FaExclamationCircle,
//   FaArrowUp,
//   FaEllipsisH,
//   FaUserPlus,
//   FaCalendarAlt,
//   FaClock,
//   FaCheckCircle,
//   FaTimesCircle
// } from "react-icons/fa";

// import { useTheme } from "../../context/ThemeContext";
// import { useEffect, useState } from "react";
// import { handlegetDashboardStat } from "../../api/database";

// export default function AdminDashboard() {
//   const [overview, setOverview] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const { isDark } = useTheme();

//   // Fetch dashboard data
//   async function handleLoadOverview() {
//     try {
//       setLoading(true);

//       const response = await handlegetDashboardStat();

//       if (response.success) {
//         setOverview(response.data);
//       }
//     } catch (error) {
//       console.error("Dashboard API Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     handleLoadOverview();
//   }, []);

//   const data = overview || {};

//   // Theme classes
//   const card = isDark
//     ? "bg-gray-800 border-gray-700"
//     : "bg-white border-gray-100";

//   const muted = isDark ? "text-gray-400" : "text-gray-500";
//   const heading = isDark ? "text-white" : "text-gray-900";

//   const iconColors = {
//     blue: "bg-blue-500/10 text-blue-500",
//     purple: "bg-purple-500/10 text-purple-500",
//     orange: "bg-orange-500/10 text-orange-500",
//     green: "bg-green-500/10 text-green-500"
//   };

//   const statusColors = {
//     Pending: "bg-yellow-500/10 text-yellow-500",
//     Approved: "bg-green-500/10 text-green-500",
//     Rejected: "bg-red-500/10 text-red-500"
//   };

//   // Dynamic statistics
//   const stats = [
//     {
//       title: "Total Employees",
//       value: data.totalEmployees ?? 0,
//       icon: <FaUsers />,
//       color: "blue"
//     },
//     {
//       title: "Departments",
//       value: data.totalDepartments ?? 0,
//       icon: <FaBuilding />,
//       color: "purple"
//     },
//     {
//       title: "Pending Leaves",
//       value: data.pendingLeaves ?? 0,
//       icon: <FaCalendarCheck />,
//       color: "orange"
//     },
//     {
//       title: "Pending Complaints",
//       value: data.pendingComplaints ?? 0,
//       icon: <FaExclamationCircle />,
//       color: "green"
//     }
//   ];

//   // Attendance data
//   const attendance = data.attendance || {
//     present: 0,
//     absent: 0,
//     "half day": 0,
//     leave: 0
//   };

//   const attendanceItems = [
//     {
//       label: "Present",
//       count: attendance.present || 0,
//       color: "bg-green-500"
//     },
//     {
//       label: "Absent",
//       count: attendance.absent || 0,
//       color: "bg-red-500"
//     },
//     {
//       label: "Half Day",
//       count: attendance["half day"] || 0,
//       color: "bg-orange-500"
//     },
//     {
//       label: "On Leave",
//       count: attendance.leave || 0,
//       color: "bg-blue-500"
//     }
//   ];

//   const totalAttendance = attendanceItems.reduce(
//     (total, item) => total + item.count,
//     0
//   );

//   const attendancePercentage = totalAttendance
//     ? Math.round((attendance.present / totalAttendance) * 100)
    // : 0;

//   // Department data
//   const departments = data.departments || [];

//   // Recent employees
//   const recentEmployees = data.recentEmployees || [];

//   // Dynamic date
//   const currentDate = new Date().toLocaleDateString("en-IN", {
//     month: "long",
//     year: "numeric"
//   });

//   // Loading skeleton
//   if (loading) {
//     return (
//       <div className="space-y-7 animate-pulse">

//         <div className="h-10 w-64 rounded-lg bg-gray-300/30" />

//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
//           {[1, 2, 3, 4].map(item => (
//             <div
//               key={item}
//               className={`h-32 rounded-2xl border ${card}`}
//             />
//           ))}
//         </div>

//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
//           <div className={`xl:col-span-2 h-80 rounded-2xl border ${card}`} />
//           <div className={`h-80 rounded-2xl border ${card}`} />
//         </div>

//         <div className={`h-72 rounded-2xl border ${card}`} />

//       </div>
//     );
//   }

//   return (
//     <div className="space-y-7">

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//         <div>
//           <h1 className={`text-2xl font-bold ${heading}`}>
//             Dashboard Overview
//           </h1>

//           <p className={`text-sm mt-1 ${muted}`}>
//             Welcome back! Here's what's happening in your organization.
//           </p>
//         </div>

//         <div className={`flex items-center gap-2 border rounded-xl px-4 py-2 text-sm ${card} ${heading}`}>
//           <FaCalendarAlt className={muted} />
//           {currentDate}
//         </div>
//       </div>

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

//         {stats.map((item, index) => (
//           <div
//             key={index}
//             className={`border rounded-2xl p-5 shadow-sm ${card}`}
//           >
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className={`text-sm font-medium ${muted}`}>
//                   {item.title}
//                 </p>

//                 <h2 className={`text-3xl font-bold mt-3 ${heading}`}>
//                   {item.value}
//                 </h2>
//               </div>

//               <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${iconColors[item.color]}`}>
//                 {item.icon}
//               </div>
//             </div>

//             <div className={`flex items-center gap-2 mt-4 text-xs ${muted}`}>
//               <span>Current overview</span>
//             </div>
//           </div>
//         ))}

//       </div>

//       {/* Middle Section */}
//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

//         {/* Departments */}
//         <div className={`xl:col-span-2 border rounded-2xl p-6 ${card}`}>

//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h3 className={`font-bold text-lg ${heading}`}>
//                 Departments Overview
//               </h3>

//               <p className={`text-sm mt-1 ${muted}`}>
//                 All departments in your organization
//               </p>
//             </div>

//             <button className={`p-2 rounded-lg ${muted}`}>
//               <FaEllipsisH />
//             </button>
//           </div>

//           {departments.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//               {departments.map((department, index) => {
//                 const colors = [
//                   "bg-blue-500/10 text-blue-500",
//                   "bg-purple-500/10 text-purple-500",
//                   "bg-orange-500/10 text-orange-500",
//                   "bg-green-500/10 text-green-500"
//                 ];

//                 return (
//                   <div
//                     key={department._id}
//                     className={`border rounded-xl p-4 ${
//                       isDark ? "border-gray-700" : "border-gray-100"
//                     }`}
//                   >
//                     <div className="flex items-center gap-3">

//                       <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${colors[index % colors.length]}`}>
//                         <FaBuilding />
//                       </div>

//                       <div className="min-w-0">
//                         <h4 className={`font-semibold ${heading}`}>
//                           {department.name}
//                         </h4>

//                         <p className={`text-xs mt-1 ${muted}`}>
//                           Department {index + 1}
//                         </p>
//                       </div>

//                     </div>

//                     <p className={`text-sm mt-4 ${muted}`}>
//                       {department.description || "No description available"}
//                     </p>

//                   </div>
//                 );
//               })}

//             </div>
//           ) : (
//             <div className={`text-center py-12 ${muted}`}>
//               No departments found
//             </div>
//           )}

//         </div>

//         {/* Attendance Summary */}
//         <div className={`border rounded-2xl p-6 ${card}`}>

//           <h3 className={`font-bold text-lg ${heading}`}>
//             Attendance Summary
//           </h3>

//           <p className={`text-sm mt-1 ${muted}`}>
//             Today's employee attendance
//           </p>

//           <div className="mt-7 space-y-6">

//             {attendanceItems.map((item, index) => {
//               const percentage = totalAttendance
//                 ? Math.round((item.count / totalAttendance) * 100)
//                 : 0;

//               return (
//                 <div key={index}>

//                   <div className="flex justify-between text-sm mb-2">
//                     <span className={muted}>
//                       {item.label}
//                     </span>

//                     <span className={`font-semibold ${heading}`}>
//                       {item.count}
//                     </span>
//                   </div>

//                   <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
//                     <div
//                       className={`h-full rounded-full ${item.color}`}
//                       style={{ width: `${percentage}%` }}
//                     />
//                   </div>

//                   <p className={`text-xs mt-1 text-right ${muted}`}>
//                     {percentage}%
//                   </p>

//                 </div>
//               );
//             })}

//           </div>

//           <div className={`mt-7 pt-5 border-t ${isDark ? "border-gray-700" : "border-gray-100"}`}>
//             <p className={`text-xs ${muted}`}>
//               Present rate
//             </p>

//             <h2 className="text-3xl font-bold text-green-500 mt-1">
//               {attendancePercentage}%
//             </h2>
//           </div>

//         </div>

//       </div>

//       {/* Recent Employees */}
//       <div className={`border rounded-2xl p-6 ${card}`}>

//         <div className="flex justify-between items-center mb-5">
//           <div>
//             <h3 className={`text-lg font-bold ${heading}`}>
//               Recent Employees
//             </h3>

//             <p className={`text-sm mt-1 ${muted}`}>
//               Recently added employees in your organization
//             </p>
//           </div>

//           <button className="text-sm font-semibold text-blue-500 hover:text-blue-600">
//             View All
//           </button>
//         </div>

//         <div className="overflow-x-auto">

//           <table className="w-full min-w-[650px] text-left">

//             <thead>
//               <tr className={`text-xs uppercase ${muted} border-b ${isDark ? "border-gray-700" : "border-gray-100"}`}>
//                 <th className="py-3 font-semibold">Employee</th>
//                 <th className="py-3 font-semibold">Email</th>
//                 <th className="py-3 font-semibold">Designation</th>
//                 <th className="py-3 font-semibold">Department</th>
//                 <th className="py-3 font-semibold">Joining Date</th>
//               </tr>
//             </thead>

//             <tbody>

//               {recentEmployees.length > 0 ? (
//                 recentEmployees.map((employee) => {

//                   const department = departments.find(
//                     dept => dept._id === employee.department
//                   );

//                   return (
//                     <tr
//                       key={employee._id}
//                       className={`border-b last:border-0 ${
//                         isDark ? "border-gray-700" : "border-gray-100"
//                       }`}
//                     >

//                       <td className="py-4">
//                         <div className="flex items-center gap-3">

//                           <div className="w-9 h-9 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center text-xs font-bold uppercase">
//                             {employee.name?.charAt(0)}
//                           </div>

//                           <div>
//                             <p className={`text-sm font-semibold capitalize ${heading}`}>
//                               {employee.name}
//                             </p>

//                             <p className={`text-xs ${muted}`}>
//                               {employee.role}
//                             </p>
//                           </div>

//                         </div>
//                       </td>

//                       <td className={`text-sm ${muted}`}>
//                         {employee.email}
//                       </td>

//                       <td className={`text-sm capitalize ${muted}`}>
//                         {employee.designation || "N/A"}
//                       </td>

//                       <td className={`text-sm ${muted}`}>
//                         {department?.name || "N/A"}
//                       </td>

//                       <td className={`text-sm ${muted}`}>
//                         {employee.joiningDate
//                           ? new Date(employee.joiningDate).toLocaleDateString("en-IN")
//                           : "N/A"}
//                       </td>

//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="5" className={`text-center py-10 ${muted}`}>
//                     No employees found
//                   </td>
//                 </tr>
//               )}

//             </tbody>

//           </table>

//         </div>

//       </div>

//     </div>
//   );
// }
