import { query } from '../config/db.js';
import { withinGeofence } from '../utils/geofence.js';

export const markAttendance = async (req, res, next) => {
  try {
    const { siteLat, siteLng, currentLat, currentLng } = req.body;
    const isWithin = withinGeofence(siteLat, siteLng, currentLat, currentLng, 150);

    const sql = `
      INSERT INTO attendance_logs (user_id, site_lat, site_lng, current_lat, current_lng, within_geofence)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const { rows } = await query(sql, [req.user.id, siteLat, siteLng, currentLat, currentLng, isWithin]);
    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};
