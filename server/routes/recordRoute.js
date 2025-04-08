import express from 'express';
import { createRecord, deleteRecord, displayRecord, updateRecord } from '../controllers/recordController.js';
const router=express.Router();


router.get('/display', displayRecord);
router.post('/create', createRecord);
router.put('/update/:id',updateRecord);  
router.delete('/delete/:id',deleteRecord);

export default router;
