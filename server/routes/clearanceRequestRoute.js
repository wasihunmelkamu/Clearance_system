import express from 'express';
import { displayCleared, InfoCleared, insertCleared, updateCleared } from '../controllers/clearedStaffController.js';
import { displayAllRequest, displayRequestByDept, createRequest, updateRequestDept, updateRequestVice } from '../controllers/clearanceRequestController.js';
import { requestMiddleware } from '../middlewares/validation.js';
const router = express.Router();

router.post('/create', requestMiddleware,createRequest);
router.put('/update',updateRequestDept);
router.put('/final',updateRequestVice);
router.get('/get',displayAllRequest);
router.get('/department/get',displayRequestByDept);

export default router;