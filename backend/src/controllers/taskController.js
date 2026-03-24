import { query } from '../config/db.js';
import { createTask, getTasks } from '../models/taskModel.js';

export const listTasks = async (req, res, next) => {
  try {
    const tasks = await getTasks();
    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

export const addTask = async (req, res, next) => {
  try {
    const task = await createTask(req.body);
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, completionNotes } = req.body;
    const sql = `UPDATE tasks SET status = $1, completion_notes = $2, updated_at = NOW() WHERE id = $3 RETURNING *`;
    const { rows } = await query(sql, [status, completionNotes || null, id]);
    if (!rows[0]) return res.status(404).json({ message: 'Task not found' });
    return res.json(rows[0]);
  } catch (error) {
    return next(error);
  }
};
