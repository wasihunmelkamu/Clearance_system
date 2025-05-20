import express from'express';
import { createStatus, deletestatus, displayAll, displayForIn, displayStaff, progress } from '../controllers/statusController.js';
import { request } from '../controllers/dashboardController.js';

const router = express.Router();

router.post('/createStatus',createStatus);
router.get('/display',displayStaff);
router.get('/displayall',displayAll);
router.get('/displayall/:id',displayForIn);
router.delete('/delete',deletestatus);
router.get('/progress',progress);
router.get('/request', request);

export default router;
