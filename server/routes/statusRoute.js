import express from'express';
import { createStatus, deletestatus, displayAll, displayStaff, progress } from '../controllers/statusController.js';

const router = express.Router();

router.post('/createStatus',createStatus);
router.get('/display',displayStaff);
router.get('/displayall',displayAll);
router.delete('/delete',deletestatus);
router.get('/progress',progress);

export default router;
