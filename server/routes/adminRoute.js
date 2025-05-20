import express from 'express';
import { login, dashboard, registerAdmin} from '../controllers/adminController.js';
import { registerAdminMiddleware, registerUserMiddleware } from '../middlewares/validation.js';
import { allStaff, registerUser } from '../controllers/staffController.js';
import { department } from '../controllers/dashboardController.js';

const router=express.Router();
router.post('/create',registerAdminMiddleware,registerAdmin);
router.post('/login', login);
router.post('/register',registerUserMiddleware,registerUser);
router.get('/dashboard', dashboard);
router.get('/department',department);
router.get('/allstaff',allStaff)


export default router;