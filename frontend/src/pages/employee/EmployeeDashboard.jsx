import {
  FaWallet,
  FaBullhorn,
  FaCalendarCheck,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaArrowUp,
  FaArrowRight,
  FaPlus,
  FaFileAlt,
  FaMoneyBillWave,
  FaBell,
} from "react-icons/fa";

const overview = [
  {
    title: "Total Leaves",
    value: "05",
    subtitle: "Leaves available",
    icon: <FaCalendarAlt />,
    color: "teal",
    trend: "+2",
  },
  {
    title: "Total Notices",
    value: "08",
    subtitle: "Active announcements",
    icon: <FaBullhorn />,
    color: "violet",
    trend: "3 new",
  },
  {
    title: "Monthly Salary",
    value: "₹25,000",
    subtitle: "December 2026",
    icon: <FaWallet />,
    color: "blue",
    trend: "Paid",
  },
];

const leaveStats = [
  {
    title: "Applied",
    value: 5,
    color: "bg-blue-500",
    icon: <FaFileAlt />,
  },
  {
    title: "Approved",
    value: 3,
    color: "bg-emerald-500",
    icon: <FaCheckCircle />,
  },
  {
    title: "Pending",
    value: 1,
    color: "bg-amber-500",
    icon: <FaClock />,
  },
  {
    title: "Rejected",
    value: 1,
    color: "bg-rose-500",
    icon: <FaTimesCircle />,
  },
];

const activities = [
  {
    title: "Leave Application Submitted",
    description: "Your casual leave application was submitted.",
    date: "Today, 10:30 AM",
    icon: <FaCalendarCheck />,
    color: "text-blue-500 bg-blue-50 dark:bg-blue-500/10",
  },
  {
    title: "Salary Credited",
    description: "Your monthly salary has been processed.",
    date: "Yesterday",
    icon: <FaMoneyBillWave />,
    color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    title: "New Company Notice",
    description: "A new announcement has been published.",
    date: "10 Dec, 2026",
    icon: <FaBell />,
    color: "text-violet-500 bg-violet-50 dark:bg-violet-500/10",
  },
];

export default function EmployeeDashboard() {
  const totalLeaves = leaveStats.reduce(
    (total, item) => total + item.value,
    0
  );

  return (
    <div className="space-y-8 pb-8">

      {/* Welcome Header */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mb-2">
            EMPLOYEE DASHBOARD
          </p>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome back, Employee 👋
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Here's what's happening with your account today.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition">
          <FaPlus />
          Apply for Leave
        </button>
      </section>

      {/* Overview Cards */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {overview.map((item, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/20 transition duration-300"
            >
              <div className="flex items-start justify-between">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl
                  ${item.color === "teal" ? "bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400" : ""}
                  ${item.color === "violet" ? "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400" : ""}
                  ${item.color === "blue" ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" : ""}
                `}>
                  {item.icon}
                </div>

                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  {item.trend}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
                  {item.value}
                </h2>

                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leave Summary + Leave Balance */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Leave Statistics */}
        <div className="xl:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 md:p-6">

          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Leave Overview
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Your leave application statistics
              </p>
            </div>

            <button className="text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline">
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {leaveStats.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800"
              >
                <div className={`w-9 h-9 rounded-lg ${item.color} text-white flex items-center justify-center text-sm`}>
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
                  {item.value.toString().padStart(2, "0")}
                </h3>

                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-7">
            <div className="flex justify-between items-center text-sm mb-3">
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                Leave distribution
              </span>

              <span className="text-gray-500 dark:text-gray-400">
                {totalLeaves} Applications
              </span>
            </div>

            <div className="h-3 w-full flex overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              {leaveStats.map((item, index) => (
                <div
                  key={index}
                  className={`${item.color} transition-all`}
                  style={{
                    width: `${(item.value / totalLeaves) * 100}%`,
                  }}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-5 mt-4">
              {leaveStats.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leave Balance */}
        <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute right-10 bottom-[-60px] w-40 h-40 bg-white/10 rounded-full" />

          <div className="relative z-10">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-xl">
              <FaCalendarAlt />
            </div>

            <p className="text-sm text-teal-50 mt-6">
              Available Leave Balance
            </p>

            <h2 className="text-5xl font-bold mt-2">
              05
              <span className="text-lg font-medium text-teal-100 ml-2">
                Days
              </span>
            </h2>

            <div className="h-px bg-white/20 my-6" />

            <div className="flex justify-between text-sm">
              <span className="text-teal-100">Total Allocation</span>
              <span className="font-semibold">12 Days</span>
            </div>

            <div className="flex justify-between text-sm mt-3">
              <span className="text-teal-100">Used Leaves</span>
              <span className="font-semibold">07 Days</span>
            </div>

            <button className="mt-7 w-full py-3 rounded-xl bg-white text-teal-700 font-bold text-sm hover:bg-teal-50 transition flex items-center justify-center gap-2">
              Apply for Leave <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* Recent Activities */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 md:p-6">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Recent Activities
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Your latest account updates
              </p>
            </div>

            <button className="text-sm text-teal-600 dark:text-teal-400 font-semibold">
              View All
            </button>
          </div>

          <div className="space-y-5">
            {activities.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  {item.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {item.description}
                  </p>

                  <p className="text-[11px] text-gray-400 mt-2">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 md:p-6">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Latest Announcements
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Important updates from administration
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <FaBullhorn />
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-teal-200 dark:hover:border-teal-800 transition">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-gray-800 dark:text-white">
                  Monthly Team Meeting
                </h3>

                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400 px-2 py-1 rounded-full">
                  NEW
                </span>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                All employees are requested to attend the upcoming monthly team meeting.
              </p>

              <p className="text-[11px] text-gray-400 mt-3">
                Posted on 10 December, 2026
              </p>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-teal-200 dark:hover:border-teal-800 transition">
              <h3 className="text-sm font-bold text-gray-800 dark:text-white">
                Updated Leave Policy
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                Please review the updated company leave policy before applying for leave.
              </p>

              <p className="text-[11px] text-gray-400 mt-3">
                Posted on 08 December, 2026
              </p>
            </div>
          </div>

          <button className="w-full mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline">
            View All Notices <FaArrowRight size={11} />
          </button>
        </div>
      </section>
    </div>
  );
}
