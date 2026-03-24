import { query } from '../config/db.js';

export const createUser = async ({ name, email, passwordHash, role }) => {
  const sql = `
    INSERT INTO users (name, email, password_hash, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role, created_at
  `;
  const { rows } = await query(sql, [name, email, passwordHash, role]);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0];
};
