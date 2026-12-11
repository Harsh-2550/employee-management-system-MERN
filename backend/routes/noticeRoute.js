import { getAllNotices, createNotice } from '../controller/noticeController.js';
import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', authenticateUser, getAllNotices);
router.post('/', authenticateUser, authorizeRoles('admin'), createNotice);

export default router;