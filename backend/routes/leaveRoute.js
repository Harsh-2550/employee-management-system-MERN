import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middlewares/authMiddleware.js';
import { getAllLeave, getLeaveById, createLeave, updateLeaveById, deleteLeaveBYId } from '../controller/leaveController.js';

const router = Router();

router.get('/', authenticateUser, getAllLeave);
router.get('/:id', authenticateUser, authorizeRoles('admin'), getLeaveById);
router.post('/', authenticateUser, createLeave);
router.put('/:id', authenticateUser, authorizeRoles('admin'), updateLeaveById);
router.delete('/:id', authenticateUser, authorizeRoles('admin'), deleteLeaveBYId);

export default router;