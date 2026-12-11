import express from "express";

import {
  createPayroll,
  getAllPayrolls,
  getPayrollById,
  getEmployeePayrolls,
  getPayrollByMonth,
  updatePayroll,
  updatePaymentStatus,
  deletePayroll,
  getPayrollStats
} from "../controller/payrollController.js";

import { authenticateUser, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Admin routes
router.post("/", authenticateUser, authorizeRoles("admin"), createPayroll);

router.get("/", authenticateUser, authorizeRoles("admin"), getAllPayrolls);

router.get("/stats", authenticateUser, authorizeRoles("admin"), getPayrollStats);

router.get("/month/:month/:year", authenticateUser, authorizeRoles("admin"), getPayrollByMonth);

router.get("/:id", authenticateUser, authorizeRoles("admin"), getPayrollById);

router.put("/:id", authenticateUser, authorizeRoles("admin"), updatePayroll);

router.patch("/:id/payment", authenticateUser, authorizeRoles("admin"), updatePaymentStatus);

router.delete("/:id", authenticateUser, authorizeRoles("admin"), deletePayroll);

// Employee routes
router.get("/employee/history", authenticateUser, authorizeRoles("employee"), getEmployeePayrolls);

export default router;
