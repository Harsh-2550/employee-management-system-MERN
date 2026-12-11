import mongoose from "mongoose";
import Payroll from "../models/payrollModel.js";
import User from "../models/userModel.js";

// Helper function: Calculate salary totals
const calculateSalary = ({
  basicSalary,
  allowances = {},
  bonus = 0,
  deductions = {}
}) => {
  const totalAllowances =
    Number(allowances.hra || 0) +
    Number(allowances.transport || 0) +
    Number(allowances.medical || 0) +
    Number(allowances.other || 0);

  const totalDeductions =
    Number(deductions.tax || 0) +
    Number(deductions.providentFund || 0) +
    Number(deductions.insurance || 0) +
    Number(deductions.other || 0);

  const grossSalary =
    Number(basicSalary) + totalAllowances + Number(bonus || 0);

  const netSalary = grossSalary - totalDeductions;

  return {
    grossSalary,
    totalDeductions,
    netSalary
  };
};

// Helper function: Validate salary values
const validateSalary = (salary) => {
  const values = [
    salary.basicSalary,
    salary.bonus,
    ...Object.values(salary.allowances || {}),
    ...Object.values(salary.deductions || {})
  ];

  return values.every(
    (value) =>
      value === undefined ||
      (Number.isFinite(Number(value)) && Number(value) >= 0)
  );
};

// ==========================================
// 1. CREATE PAYROLL
// Admin generates payroll for an employee
// ==========================================
export const createPayroll = async (req, res) => {
  try {
    const {
      employee,
      month,
      year,
      basicSalary,
      allowances,
      bonus,
      deductions,
      paymentMethod
    } = req.body;

    // Check required fields
    if (
      !employee ||
      !month ||
      !year ||
      basicSalary === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Employee, month, year and basic salary are required."
      });
    }

    // Validate employee ID
    if (!mongoose.Types.ObjectId.isValid(employee)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID."
      });
    }

    // Validate month and year
    if (
      !Number.isInteger(Number(month)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      !Number.isInteger(Number(year)) ||
      Number(year) < 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid month or year."
      });
    }

    // Check employee existence
    const employeeExists = await User.findById(employee);

    if (!employeeExists) {
      return res.status(404).json({
        success: false,
        message: "Employee not found."
      });
    }

    // Prevent duplicate payroll for the same month
    const existingPayroll = await Payroll.findOne({
      employee,
      month: Number(month),
      year: Number(year)
    });

    if (existingPayroll) {
      return res.status(409).json({
        success: false,
        message: "Payroll already exists for this employee and month."
      });
    }

    // Validate salary inputs
    const salaryData = {
      basicSalary,
      allowances,
      bonus,
      deductions
    };

    if (!validateSalary(salaryData)) {
      return res.status(400).json({
        success: false,
        message: "Salary amounts must be valid non-negative numbers."
      });
    }

    // Calculate gross, deductions and net salary
    const totals = calculateSalary(salaryData);

    if (totals.netSalary < 0) {
      return res.status(400).json({
        success: false,
        message: "Total deductions cannot exceed gross salary."
      });
    }

    // Create payroll record
    const payroll = await Payroll.create({
      employee,
      month: Number(month),
      year: Number(year),
      basicSalary: Number(basicSalary),
      allowances,
      bonus: Number(bonus || 0),
      deductions,
      ...totals,
      paymentMethod
    });

    const populatedPayroll = await Payroll.findById(payroll._id)
      .populate("employee", "firstname lastname email");

    return res.status(201).json({
      success: true,
      message: "Payroll generated successfully.",
      payroll: populatedPayroll
    });

  } catch (error) {
    // Handle duplicate unique-index errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Payroll already exists for this employee and month."
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 2. GET ALL PAYROLLS
// Admin gets all payroll records with filters
// ==========================================
export const getAllPayrolls = async (req, res) => {
  try {
    const { month, year, paymentStatus, employee, page = 1, limit = 10 } =
      req.query;

    const filter = {};

    if (month) filter.month = Number(month);
    if (year) filter.year = Number(year);
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    if (employee) {
      if (!mongoose.Types.ObjectId.isValid(employee)) {
        return res.status(400).json({
          success: false,
          message: "Invalid employee ID."
        });
      }

      filter.employee = employee;
    }

    // Pagination
    const pageNumber = Math.max(1, Number(page) || 1);
    const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));

    const [payrolls, total] = await Promise.all([
      Payroll.find(filter)
        .populate("employee", "firstname lastname email")
        .sort({ year: -1, month: -1, createdAt: -1 })
        .skip((pageNumber - 1) * limitNumber)
        .limit(limitNumber),

      Payroll.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / limitNumber),
      payrolls
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 3. GET PAYROLL BY ID
// Fetch individual payroll details
// ==========================================
export const getPayrollById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payroll ID."
      });
    }

    const payroll = await Payroll.findById(id)
      .populate("employee", "firstname lastname email");

    if (!payroll) {
      return res.status(404).json({
        success: false,
        message: "Payroll record not found."
      });
    }

    return res.status(200).json({
      success: true,
      payroll
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 4. GET EMPLOYEE PAYROLL HISTORY
// Logged-in employee gets their own payroll
// ==========================================
export const getEmployeePayrolls = async (req, res) => {
  try {
    // Employee ID comes from authentication middleware
    const employeeId = req.user.id;

    const payrolls = await Payroll.find({
      employee: employeeId
    })
      .sort({ year: -1, month: -1 })
      .populate("employee", "firstname lastname email");

    return res.status(200).json({
      success: true,
      total: payrolls.length,
      payrolls
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 5. GET PAYROLL BY MONTH AND YEAR
// ==========================================
export const getPayrollByMonth = async (req, res) => {
  try {
    const { month, year } = req.params;

    if (
      !Number.isInteger(Number(month)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      !Number.isInteger(Number(year)) ||
      Number(year) < 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid month or year."
      });
    }

    const payrolls = await Payroll.find({
      month: Number(month),
      year: Number(year)
    })
      .populate("employee", "firstname lastname email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: payrolls.length,
      payrolls
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 6. UPDATE PAYROLL
// Update salary details before payment
// ==========================================
export const updatePayroll = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payroll ID."
      });
    }

    const payroll = await Payroll.findById(id);

    if (!payroll) {
      return res.status(404).json({
        success: false,
        message: "Payroll record not found."
      });
    }

    // Do not allow salary changes after successful payment
    if (payroll.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Paid payroll cannot be modified."
      });
    }

    const {
      basicSalary,
      allowances,
      bonus,
      deductions,
      paymentMethod
    } = req.body;

    // Merge new values with existing salary data
    const salaryData = {
      basicSalary: basicSalary ?? payroll.basicSalary,
      allowances: {
        ...payroll.allowances.toObject(),
        ...(allowances || {})
      },
      bonus: bonus ?? payroll.bonus,
      deductions: {
        ...payroll.deductions.toObject(),
        ...(deductions || {})
      }
    };

    if (!validateSalary(salaryData)) {
      return res.status(400).json({
        success: false,
        message: "Salary amounts must be valid non-negative numbers."
      });
    }

    // Recalculate salary totals
    const totals = calculateSalary(salaryData);

    if (totals.netSalary < 0) {
      return res.status(400).json({
        success: false,
        message: "Total deductions cannot exceed gross salary."
      });
    }

    // Update payroll fields
    payroll.basicSalary = salaryData.basicSalary;
    payroll.allowances = salaryData.allowances;
    payroll.bonus = salaryData.bonus;
    payroll.deductions = salaryData.deductions;
    payroll.paymentMethod = paymentMethod ?? payroll.paymentMethod;

    payroll.grossSalary = totals.grossSalary;
    payroll.totalDeductions = totals.totalDeductions;
    payroll.netSalary = totals.netSalary;

    await payroll.save();

    return res.status(200).json({
      success: true,
      message: "Payroll updated successfully.",
      payroll
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 7. UPDATE PAYMENT STATUS
// Admin updates payment status and transaction ID
// ==========================================
export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus, transactionId, paymentMethod } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payroll ID."
      });
    }

    const allowedStatuses = ["pending", "processing", "paid", "failed"];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status."
      });
    }

    const payroll = await Payroll.findById(id);

    if (!payroll) {
      return res.status(404).json({
        success: false,
        message: "Payroll record not found."
      });
    }

    // Require transaction ID when payment succeeds
    if (paymentStatus === "paid" && !transactionId) {
      return res.status(400).json({
        success: false,
        message: "Transaction ID is required for paid payroll."
      });
    }

    payroll.paymentStatus = paymentStatus;

    if (transactionId !== undefined) {
      payroll.transactionId = transactionId;
    }

    if (paymentMethod !== undefined) {
      payroll.paymentMethod = paymentMethod;
    }

    await payroll.save();

    return res.status(200).json({
      success: true,
      message: "Payment status updated successfully.",
      payroll
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 8. DELETE PAYROLL
// Admin deletes an unpaid payroll record
// ==========================================
export const deletePayroll = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payroll ID."
      });
    }

    const payroll = await Payroll.findById(id);

    if (!payroll) {
      return res.status(404).json({
        success: false,
        message: "Payroll record not found."
      });
    }

    // Prevent deletion of already paid payroll records
    if (payroll.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Paid payroll cannot be deleted."
      });
    }

    await payroll.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Payroll deleted successfully."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ==========================================
// 9. PAYROLL DASHBOARD STATISTICS
// Admin dashboard payroll summary
// ==========================================
export const getPayrollStats = async (req, res) => {
  try {
    const { month, year } = req.query;

    const now = new Date();

    const selectedMonth = Number(month) || now.getMonth() + 1;
    const selectedYear = Number(year) || now.getFullYear();

    const stats = await Payroll.aggregate([
      {
        $match: {
          month: selectedMonth,
          year: selectedYear
        }
      },
      {
        $group: {
          _id: null,

          totalPayrolls: { $sum: 1 },

          totalGrossSalary: { $sum: "$grossSalary" },

          totalDeductions: { $sum: "$totalDeductions" },

          totalNetSalary: { $sum: "$netSalary" },

          paidAmount: {
            $sum: {
              $cond: [
                { $eq: ["$paymentStatus", "paid"] },
                "$netSalary",
                0
              ]
            }
          },

          pendingAmount: {
            $sum: {
              $cond: [
                { $ne: ["$paymentStatus", "paid"] },
                "$netSalary",
                0
              ]
            }
          },

          paidCount: {
            $sum: {
              $cond: [
                { $eq: ["$paymentStatus", "paid"] },
                1,
                0
              ]
            }
          },

          pendingCount: {
            $sum: {
              $cond: [
                { $eq: ["$paymentStatus", "pending"] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Return default values when no payroll records exist
    const result = stats[0] || {
      totalPayrolls: 0,
      totalGrossSalary: 0,
      totalDeductions: 0,
      totalNetSalary: 0,
      paidAmount: 0,
      pendingAmount: 0,
      paidCount: 0,
      pendingCount: 0
    };

    return res.status(200).json({
      success: true,
      month: selectedMonth,
      year: selectedYear,
      stats: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
