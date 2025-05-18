import express from 'express';
import { displayCleared, InfoCleared, insertCleared, updateCleared } from '../controllers/clearedStaffController.js';
import { displayAllRequest, displayRequestByDept, updateRequestDept, updateRequestVice } from '../controllers/clearanceRequestController.js';
const router = express.Router();

router.put('/update',updateRequestDept);
router.put('/final',updateRequestVice);
router.get('/get',displayAllRequest);
router.get('/department/get',displayRequestByDept);

export default router;