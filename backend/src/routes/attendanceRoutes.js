import { Router } from 'express';
import { markAttendance } from '../controllers/attendanceController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/mark', authenticate, authorize('worker', 'supervisor'), markAttendance);

export default router;
