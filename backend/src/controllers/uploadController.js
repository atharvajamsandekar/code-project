import { query } from '../config/db.js';
import { verifyBillImage } from '../services/aiVerifierService.js';

export const uploadProofImages = async (req, res, next) => {
  try {
    const { taskId, kind } = req.body;
    const imageUrl = req.file?.path;

    const sql = `
      INSERT INTO task_images (task_id, uploaded_by, image_url, image_kind)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await query(sql, [taskId, req.user.id, imageUrl, kind]);
    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

export const uploadFuelExpense = async (req, res, next) => {
  try {
    const { vehicleId, amount, liters } = req.body;
    const billImageUrl = req.file?.path;
    const aiVerification = await verifyBillImage(billImageUrl);

    const sql = `
      INSERT INTO fuel_expenses (vehicle_id, worker_id, amount, liters, bill_image_url, ai_verdict, ai_confidence)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const { rows } = await query(sql, [
      vehicleId,
      req.user.id,
      amount,
      liters,
      billImageUrl,
      aiVerification.verdict,
      aiVerification.confidence,
    ]);

    return res.status(201).json({ expense: rows[0], aiVerification });
  } catch (error) {
    return next(error);
  }
};
