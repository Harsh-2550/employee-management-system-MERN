import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middlewares/authMiddleware.js';
import { getAllDepartments, createDepartment, updateDepartment, deleteDepartment, getDepartmentsById } from '../controller/departmentController.js';

const router = Router();

router.get('/', authenticateUser, authorizeRoles('admin'), getAllDepartments);
router.post('/', authenticateUser, authorizeRoles('admin'), createDepartment);
router.get('/:id', authenticateUser, authorizeRoles('admin'), getDepartmentsById)
router.put('/:id', authenticateUser, authorizeRoles('admin'), updateDepartment);
router.delete('/:id', authenticateUser, authorizeRoles('admin'), deleteDepartment);

export default router;