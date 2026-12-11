import { Router } from "express";
import { createEmployee, deleteEmployee, getAllEmployees, updateEmployee, getEmployeeById } from "../controller/employeeController.js";
import { authenticateUser, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = Router();

router.get('/', authenticateUser, authorizeRoles('admin'), getAllEmployees);
router.post('/', authenticateUser, authorizeRoles('admin'), createEmployee);
router.get('/:id', authenticateUser, authorizeRoles('admin'), getEmployeeById);
router.put('/:id', authenticateUser, authorizeRoles('admin'), updateEmployee);
router.delete('/:id', authenticateUser, authorizeRoles('admin'), deleteEmployee);

export default router