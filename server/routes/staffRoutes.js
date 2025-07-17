import { login , forgot_password, password_reset, dashboared, changePass, editUser, deleteUser, logger, StaffDetail} from "../controllers/staffController.js";
import { authStaff } from "../middlewares/authenticate.js";
import { createRequest } from '../controllers/clearanceRequestController.js';
import { requestMiddleware } from "../middlewares/validation.js";
import upload from "../middlewares/upload.js";

import express from 'express';
import { displayForIn, displayForInStaff } from "../controllers/statusController.js";
const router=express.Router();

router.post('/login', login);
router.get('/logger',logger);
router.get('/display',displayForInStaff);
router.post('/request', requestMiddleware,createRequest);
router.post('/forgot_password', forgot_password);
router.post('/password_reset',password_reset);  
router.get('/dashboard',authStaff,dashboared);
router.post('/changepassword',changePass);
router.delete('/delete/:id',upload.single('photo'), deleteUser);
router.put('/update/:id',upload.single('photo'), editUser);
router.get('/detail/:id',StaffDetail);


export default router;