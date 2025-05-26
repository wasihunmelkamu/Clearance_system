import express from 'express';
import { login, dashboard, registerAdmin} from '../controllers/adminController.js';
import { registerAdminMiddleware, registerUserMiddleware } from '../middlewares/validation.js';
import { allStaff, deleteUser, editUser, registerUser, StaffDetail } from '../controllers/staffController.js';
import { department } from '../controllers/dashboardController.js';
import upload from '../middlewares/upload.js';

const router=express.Router();
router.post('/create',registerAdminMiddleware,registerAdmin);
router.post('/login', login);
router.post('/register',upload.single('photo') , registerUserMiddleware, registerUser);
router.get('/dashboard', dashboard);
router.get('/department',department);
router.get('/allstaffs',allStaff);
router.get('/allstaffs/:id',StaffDetail);
router.delete('/allstaffs/:id', deleteUser);
router.put('/allstaffs/:id',upload.single('photo'), editUser);


export default router;