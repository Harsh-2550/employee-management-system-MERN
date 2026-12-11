import { useState, useMemo } from "react";
import {
  FaWallet,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaDownload,
  FaEye,
  FaTimes,
  FaSearch,
  FaReceipt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaPrint,
  FaChevronDown,
} from "react-icons/fa";

// Replace with your actual theme context
import { usetheme } from "../../context/ThemeContext";

const dummyPayrolls = [
  {
    _id: "1",
    month: 12,
    year: 2026,
    basicSalary: 30000,
    allowances: {
      hra: 5000,
      transport: 2000,
      medical: 1000,
      other: 1000,
    },
    bonus: 2000,
    deductions: {
      tax: 1500,
      providentFund: 1800,
      insurance: 500,
      other: 200,
    },
    grossSalary: 41000,
    totalDeductions: 4000,
    netSalary: 37000,
    paymentStatus: "paid",
    paymentMethod: "bank_transfer",
    transactionId: "TXN202612001",
    createdAt: "2026-12-01",
  },
  {
    _id: "2",
    month: 11,
    year: 2026,
    basicSalary: 30000,
    allowances: {
      hra: 5000,
      transport: 2000,
      medical: 1000,
      other: 0,
    },
    bonus: 0,
    deductions: {
      tax: 1500,
      providentFund: 1800,
      insurance: 500,
      other: 200,
    },
    grossSalary: 38000,
    totalDeductions: 4000,
    netSalary: 34000,
    paymentStatus: "paid",
    paymentMethod: "upi",
    transactionId: "TXN202611001",
    createdAt: "2026-11-01",
  },
  {
    _id: "3",
    month: 10,
    year: 2026,
    basicSalary: 30000,
    allowances: {
      hra: 5000,
      transport: 2000,
      medical: 1000,
      other: 0,
    },
    bonus: 0,
    deductions: {
      tax: 1500,
      providentFund: 1800,
      insurance: 500,
      other: 200,
    },
    grossSalary: 38000,
    totalDeductions: 4000,
    netSalary: 34000,
    paymentStatus: "pending",
    paymentMethod: "bank_transfer",
    transactionId: null,
    createdAt: "2026-10-01",
  },
  {
    _id: "4",
    month: 9,
    year: 2026,
    basicSalary: 30000,
    allowances: {
      hra: 5000,
      transport: 2000,
      medical: 1000,
      other: 0,
    },
    bonus: 1000,
    deductions: {
      tax: 1500,
      providentFund: 1800,
      insurance: 500,
      other: 200,
    },
    grossSalary: 39000,
    totalDeductions: 4000,
    netSalary: 35000,
    paymentStatus: "processing",
    paymentMethod: "bank_transfer",
    transactionId: null,
    createdAt: "2026-09-01",
  },
];

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function Salary() {
  const { isDark } = usetheme();

  const [payrolls, setPayrolls] = useState(dummyPayrolls);
  const [selectedPayroll, setSelectedPayroll] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const theme = {
    page: isDark ? "bg-[#0b1120] text-gray-100" : "bg-gray-50 text-gray-900",
    card: isDark
      ? "bg-[#151f32] border-gray-800"
      : "bg-white border-gray-200",
    muted: isDark ? "text-gray-400" : "text-gray-500",
    input: isDark
      ? "bg-[#0b1120] border-gray-700 text-white"
      : "bg-white border-gray-200 text-gray-800",
    hover: isDark ? "hover:bg-gray-800/60" : "hover:bg-gray-50",
    border: isDark ? "border-gray-800" : "border-gray-100",
  };

  // Filter payroll records
  const filteredPayrolls = useMemo(() => {
    return payrolls.filter((payroll) => {
      const monthName = months[payroll.month - 1];

      const matchesSearch =
        monthName.toLowerCase().includes(search.toLowerCase()) ||
        String(payroll.year).includes(search);

      const matchesYear =
        selectedYear === "all" ||
        payroll.year === Number(selectedYear);

      const matchesStatus =
        selectedStatus === "all" ||
        payroll.paymentStatus === selectedStatus;

      return matchesSearch && matchesYear && matchesStatus;
    });
  }, [payrolls, search, selectedYear, selectedStatus]);

  // Dashboard statistics
  const stats = useMemo(() => {
    const paid = payrolls.filter(
      (p) => p.paymentStatus === "paid"
    );

    const pending = payrolls.filter(
      (p) => p.paymentStatus !== "paid"
    );

    return {
      totalPaid: paid.reduce((sum, p) => sum + p.netSalary, 0),
      pending: pending.reduce((sum, p) => sum + p.netSalary, 0),
      totalRecords: payrolls.length,
      paidCount: paid.length,
    };
  }, [payrolls]);

  // Payment status badge
  const StatusBadge = ({ status }) => {
    const styles = {
      paid: "bg-emerald-500/10 text-emerald-500",
      pending: "bg-amber-500/10 text-amber-500",
      processing: "bg-blue-500/10 text-blue-500",
      failed: "bg-red-500/10 text-red-500",
    };

    const icons = {
      paid: <FaCheckCircle />,
      pending: <FaClock />,
      processing: <FaClock />,
      failed: <FaTimesCircle />,
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${styles[status]}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  // Print selected payslip
  const handlePrint = () => {
    window.print();
  };

  // Summary card
  const SummaryCard = ({ title, amount, icon, color, description }) => (
    <div className={`border rounded-2xl p-5 ${theme.card}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm ${theme.muted}`}>{title}</p>
          <h2 className="text-2xl font-bold mt-2">
            {amount}
          </h2>
          <p className={`text-xs mt-2 ${theme.muted}`}>
            {description}
          </p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen space-y-7 ${theme.page} bg-transparent`}>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Payslips</h1>
          <p className={`text-sm mt-1 ${theme.muted}`}>
            View your monthly salary and payment history.
          </p>
        </div>

        <div className={`flex items-center gap-2 text-sm px-4 py-3 rounded-xl border ${theme.card}`}>
          <FaCalendarAlt className="text-blue-500" />
          Payroll Records: {payrolls.length}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <SummaryCard
          title="Total Paid"
          amount={formatCurrency(stats.totalPaid)}
          icon={<FaWallet />}
          color="bg-emerald-500/10 text-emerald-500"
          description="Successfully received"
        />

        <SummaryCard
          title="Pending Amount"
          amount={formatCurrency(stats.pending)}
          icon={<FaClock />}
          color="bg-amber-500/10 text-amber-500"
          description="Unpaid and processing"
        />

        <SummaryCard
          title="Total Payslips"
          amount={stats.totalRecords}
          icon={<FaReceipt />}
          color="bg-blue-500/10 text-blue-500"
          description="Generated salary records"
        />

        <SummaryCard
          title="Paid Months"
          amount={stats.paidCount}
          icon={<FaMoneyBillWave />}
          color="bg-purple-500/10 text-purple-500"
          description="Successfully paid months"
        />

      </div>

      {/* Payroll History */}
      <div className={`border rounded-2xl overflow-hidden ${theme.card}`}>

        <div className="p-5 border-b border-inherit">
          <h2 className="text-lg font-bold">Salary History</h2>
          <p className={`text-sm mt-1 ${theme.muted}`}>
            Your monthly salary statements.
          </p>
        </div>

        {/* Filters */}
        <div className="p-5 flex flex-col md:flex-row gap-3">

          <div className="relative flex-1">
            <FaSearch className={`absolute left-4 top-1/2 -translate-y-1/2 ${theme.muted}`} />
            <input
              type="text"
              placeholder="Search month or year..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${theme.input}`}
            />
          </div>

          <div className="relative">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className={`px-4 py-3 appearance-none rounded-xl border outline-none ${theme.input}`}
              >
                <option value="all">All Years</option>
                {[...new Set(payrolls.map((p) => p.year))].map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>

            <FaChevronDown className="w-2 absolute top-1/2 -translate-y-1/2 right-1 text-black" />
          </div>

          <div className="relative">
            <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className={`px-4 py-3 appearance-none rounded-xl border outline-none ${theme.input}`}
            >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>

            </select>
            <FaChevronDown className="w-2 absolute top-1/2 -translate-y-1/2 right-2 text-black" />
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-400">
          <table className="w-full text-sm text-left whitespace-nowrap">

            <thead className={isDark ? "bg-gray-800/60" : "bg-gray-50"}>
              <tr className={theme.muted}>
                <th className="px-6 py-4 font-semibold">Month</th>
                <th className="px-6 py-4 font-semibold">Basic Salary</th>
                <th className="px-6 py-4 font-semibold">Gross Salary</th>
                <th className="px-6 py-4 font-semibold">Deductions</th>
                <th className="px-6 py-4 font-semibold">Net Salary</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayrolls.map((payroll) => (
                <tr
                  key={payroll._id}
                  className={`border-t ${theme.border} ${theme.hover}`}
                >
                  <td className="px-6 py-5 font-semibold">
                    {months[payroll.month - 1]} {payroll.year}
                  </td>

                  <td className="px-6 py-5">
                    {formatCurrency(payroll.basicSalary)}
                  </td>

                  <td className="px-6 py-5">
                    {formatCurrency(payroll.grossSalary)}
                  </td>

                  <td className="px-6 py-5 text-red-500">
                    -{formatCurrency(payroll.totalDeductions)}
                  </td>

                  <td className="px-6 py-5 font-bold">
                    {formatCurrency(payroll.netSalary)}
                  </td>

                  <td className="px-6 py-5">
                    <StatusBadge status={payroll.paymentStatus} />
                  </td>

                  <td className="px-6 py-5 text-center">
                    <button
                      onClick={() => setSelectedPayroll(payroll)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white transition"
                    >
                      <FaEye />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayrolls.length === 0 && (
                <tr>
                  <td colSpan="7" className={`text-center py-12 ${theme.muted}`}>
                    <FaReceipt className="mx-auto text-3xl mb-3 opacity-40" />
                    No payroll records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Payslip Modal */}
      {selectedPayroll && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${theme.card}`}>

            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b border-inherit">
              <div>
                <h2 className="text-xl font-bold">Salary Slip</h2>
                <p className={`text-sm mt-1 ${theme.muted}`}>
                  {months[selectedPayroll.month - 1]} {selectedPayroll.year}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayroll(null)}
                className={`p-2 rounded-lg ${theme.hover}`}
              >
                <FaTimes />
              </button>
            </div>

            {/* Payslip Content */}
            <div id="payslip-content" className="p-6 space-y-6">

              <div className="text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-2xl">
                  <FaReceipt />
                </div>
                <h3 className="font-bold text-xl mt-3">
                  Employee Salary Statement
                </h3>
                <p className={`text-sm mt-1 ${theme.muted}`}>
                  Pay Period: {months[selectedPayroll.month - 1]} {selectedPayroll.year}
                </p>
              </div>

              <div className={`p-5 rounded-xl text-center ${isDark ? "bg-blue-500/10" : "bg-blue-50"}`}>
                <p className={`text-sm ${theme.muted}`}>
                  Net Salary
                </p>
                <h2 className="text-3xl font-bold text-blue-500 mt-2">
                  {formatCurrency(selectedPayroll.netSalary)}
                </h2>
                <div className="mt-3">
                  <StatusBadge status={selectedPayroll.paymentStatus} />
                </div>
              </div>

              {/* Earnings */}
              <div>
                <h3 className="font-bold mb-3">Earnings</h3>

                {[
                  ["Basic Salary", selectedPayroll.basicSalary],
                  ["HRA", selectedPayroll.allowances.hra],
                  ["Transport Allowance", selectedPayroll.allowances.transport],
                  ["Medical Allowance", selectedPayroll.allowances.medical],
                  ["Other Allowances", selectedPayroll.allowances.other],
                  ["Bonus", selectedPayroll.bonus],
                ].map(([label, amount]) => (
                  <div key={label} className={`flex justify-between py-2.5 border-b ${theme.border} text-sm`}>
                    <span className={theme.muted}>{label}</span>
                    <span className="font-medium">{formatCurrency(amount)}</span>
                  </div>
                ))}

                <div className="flex justify-between py-3 font-bold">
                  <span>Gross Salary</span>
                  <span className="text-emerald-500">
                    {formatCurrency(selectedPayroll.grossSalary)}
                  </span>
                </div>
              </div>

              {/* Deductions */}
              <div>
                <h3 className="font-bold mb-3">Deductions</h3>

                {[
                  ["Tax", selectedPayroll.deductions.tax],
                  ["Provident Fund", selectedPayroll.deductions.providentFund],
                  ["Insurance", selectedPayroll.deductions.insurance],
                  ["Other Deductions", selectedPayroll.deductions.other],
                ].map(([label, amount]) => (
                  <div key={label} className={`flex justify-between py-2.5 border-b ${theme.border} text-sm`}>
                    <span className={theme.muted}>{label}</span>
                    <span className="font-medium text-red-500">
                      -{formatCurrency(amount)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between py-3 font-bold">
                  <span>Total Deductions</span>
                  <span className="text-red-500">
                    {formatCurrency(selectedPayroll.totalDeductions)}
                  </span>
                </div>
              </div>

              {/* Payment Information */}
              <div className={`p-4 rounded-xl border ${theme.border}`}>
                <h3 className="font-bold mb-3">Payment Information</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className={theme.muted}>Payment Method</span>
                    <span className="font-medium capitalize">
                      {selectedPayroll.paymentMethod.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className={theme.muted}>Transaction ID</span>
                    <span className="font-medium break-all text-right">
                      {selectedPayroll.transactionId || "Not available"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className={theme.muted}>Generated On</span>
                    <span className="font-medium">
                      {new Date(selectedPayroll.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`text-center text-xs ${theme.muted}`}>
                This is a computer-generated salary statement.
              </div>

            </div>

            {/* Modal Footer */}
            <div className={`p-5 border-t ${theme.border} flex justify-end gap-3`}>
              <button
                onClick={() => setSelectedPayroll(null)}
                className={`px-4 py-2.5 rounded-xl border ${theme.border} ${theme.hover}`}
              >
                Close
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
              >
                <FaPrint />
                Print / PDF
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
