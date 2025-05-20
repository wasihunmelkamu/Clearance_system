import express from 'express';
import { displayRequestByDept, displayRequestVice, updateRequestDept, updateRequestVice } from '../controllers/clearanceRequestController.js';
const router = express.Router();

router.put('/update',updateRequestDept);
router.put('/final',updateRequestVice);
router.get('/get',displayRequestVice);
router.get('/department/get',displayRequestByDept);

export default router;