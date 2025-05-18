import express from 'express';
import { login, dashboard, registerAdmin, department } from '../controllers/adminController.js';
import { registerAdminMiddleware, registerUserMiddleware } from '../middlewares/validation.js';
import { registerUser } from '../controllers/staffController.js';
const router=express.Router();
router.post('/register',registerAdminMiddleware,registerAdmin);
router.post('/login', login);
router.post('/register',registerUserMiddleware,registerUser)
router.get('/dashboard', dashboard);
router.get('/department',department);

export default router;