import express from 'express';
import { displayRequestByDept, displayRequestVice, rejectRequest, updateRequestDept, updateRequestVice } from '../controllers/clearanceRequestController.js';
const router = express.Router();

router.put('/update',updateRequestDept);
router.put('/vice/update',updateRequestVice);
router.put('/final',updateRequestVice);
router.get('/vice/get',displayRequestVice);
router.get('/department/get',displayRequestByDept);
router.delete('/reject',rejectRequest);

export default router;