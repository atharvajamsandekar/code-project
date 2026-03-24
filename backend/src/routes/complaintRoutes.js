import { Router } from 'express';
import { createComplaint, listComplaints } from '../controllers/complaintController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listComplaints);
router.post('/', authenticate, createComplaint);

export default router;
