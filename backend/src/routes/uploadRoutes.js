import { Router } from 'express';
import multer from 'multer';
import { imageStorage } from '../config/cloudinary.js';
import { authenticate } from '../middleware/auth.js';
import { uploadFuelExpense, uploadProofImages } from '../controllers/uploadController.js';

const router = Router();
const upload = multer({ storage: imageStorage });

router.post('/task-proof', authenticate, upload.single('image'), uploadProofImages);
router.post('/fuel-expense', authenticate, upload.single('billImage'), uploadFuelExpense);

export default router;
