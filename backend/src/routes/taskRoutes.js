import { Router } from 'express';
import { addTask, listTasks, updateTaskStatus } from '../controllers/taskController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listTasks);
router.post('/', authenticate, authorize('supervisor', 'admin'), addTask);
router.patch('/:id/status', authenticate, updateTaskStatus);

export default router;
