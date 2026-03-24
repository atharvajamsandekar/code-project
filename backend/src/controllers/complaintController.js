import { query } from '../config/db.js';

export const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category, lat, lng } = req.body;
    const sql = `
      INSERT INTO complaints (citizen_id, title, description, category, location_lat, location_lng, status)
      VALUES ($1, $2, $3, $4, $5, $6, 'open')
      RETURNING *
    `;
    const { rows } = await query(sql, [req.user.id, title, description, category, lat, lng]);
    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

export const listComplaints = async (req, res, next) => {
  try {
    const { rows } = await query('SELECT * FROM complaints ORDER BY created_at DESC');
    return res.json(rows);
  } catch (error) {
    return next(error);
  }
};
