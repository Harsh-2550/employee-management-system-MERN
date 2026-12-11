import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middlewares/authMiddleware.js';
import { getAllComplaints, getComplaintById, createcomplaint, updateComplaintById, deleteComplaintById } from '../controller/complaintController.js';

const router = Router();

router.get('/', authenticateUser, getAllComplaints);
router.get('/:id', authenticateUser, authorizeRoles('admin'), getComplaintById);
router.post('/', authenticateUser, createcomplaint);
router.put('/:id', authenticateUser, authorizeRoles('admin'), updateComplaintById);
router.delete('/:id', authenticateUser, authorizeRoles('admin'), deleteComplaintById);

export default router;