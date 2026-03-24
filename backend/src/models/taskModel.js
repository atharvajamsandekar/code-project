import { query } from '../config/db.js';

export const getTasks = async () => {
  const { rows } = await query(
    `SELECT t.*, u.name AS assigned_worker_name
     FROM tasks t
     LEFT JOIN users u ON u.id = t.assigned_worker_id
     ORDER BY t.created_at DESC`
  );
  return rows;
};

export const createTask = async (task) => {
  const sql = `
    INSERT INTO tasks (title, description, location_lat, location_lng, assigned_worker_id, priority, status)
    VALUES ($1, $2, $3, $4, $5, $6, 'assigned')
    RETURNING *
  `;
  const { rows } = await query(sql, [
    task.title,
    task.description,
    task.locationLat,
    task.locationLng,
    task.assignedWorkerId,
    task.priority,
  ]);
  return rows[0];
};
