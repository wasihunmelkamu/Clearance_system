import express from 'express';
import { displayRequestByDept, displayRequestVice, rejectRequestDept, updateRequestDept, updateRequestVice } from '../controllers/clearanceRequestController.js';
const router = express.Router();

router.put('/update',updateRequestDept);
router.put('/vice/update',updateRequestVice);
router.put('/final',updateRequestVice);
router.get('/vice/get',displayRequestVice);
router.get('/department/get',displayRequestByDept);
router.delete('/reject',rejectRequestDept);

export default router;