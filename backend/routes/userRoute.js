import { login, verify, logoutUser, getDashboardOverview, changePassword } from '../controller/userController.js';
import { Router } from 'express';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/login', login);
router.post('/logout', authenticateUser, logoutUser);
router.get('/verify', authenticateUser, verify);
router.put('/change-password', authenticateUser, changePassword);

router.get('/dashboardOverview', authenticateUser, getDashboardOverview);

export default router;