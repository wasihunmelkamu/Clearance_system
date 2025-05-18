import express from 'express';
import { login, dashboard, registerAdmin, department } from '../controllers/adminController.js';
import { registerAdminMiddleware } from '../middlewares/validation.js';
const router=express.Router();
router.post('/register',registerAdminMiddleware,registerAdmin);
router.post('/login', login);
router.get('/dashboard', dashboard);
router.get('/department',department);

export default router;