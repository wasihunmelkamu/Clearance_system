import express from 'express';
import { clearedUserMiddleware } from '../middlewares/validation.js';
import { displayCleared, InfoCleared, insertCleared, updateCleared } from '../controllers/clearedStaffController.js';

const router = express.Router();

router.post('/create',clearedUserMiddleware,insertCleared);
router.get('/get',displayCleared);
router.get('/get/:id',InfoCleared);
router.put('/edit/:id',updateCleared);``

export default router;