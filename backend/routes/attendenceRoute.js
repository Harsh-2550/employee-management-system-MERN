import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middlewares/authMiddleware.js';
import { getAllEmployeesAttendence, getEmployeeAttendenceById, createAllEmployeesAttendence, updateEmployeesAttendence } from '../controller/attendenceController.js';

const router = Router();

router.get('/:date', authenticateUser, authorizeRoles('admin'), getAllEmployeesAttendence);
router.get('/', authenticateUser, getEmployeeAttendenceById);
router.post('/', authenticateUser, authorizeRoles('admin'), createAllEmployeesAttendence);
router.put('/', authenticateUser, authorizeRoles('admin'), updateEmployeesAttendence);

export default router;