import pool from "../config/db.js";

// create (للـ register)
export const createUser = async ({ name, email, hashedPassword, role = "user", status = "approved" }) => {
  const result = await pool.query(
    `
    INSERT INTO users (name, email, hashed_password, role, status)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, email, role, status, created_at, updated_at
    `,
    [name, email, hashedPassword, role, status]
  );
  return result.rows[0];
};

// read
export const getAllUsers = async () => {
  const result = await pool.query(`
    SELECT id, name, email, role, status, created_at, updated_at
    FROM users
  `);
  return result.rows;
};

export const getUserById = async (id) => {
  const result = await pool.query(
    `
    SELECT id, name, email, role, status, created_at, updated_at
    FROM users WHERE id = $1
    `,
    [id]
  );
  return result.rows[0];
};

export const getUserByEmail = async (email) => {
  const result = await pool.query(
    `
    SELECT id, name, email, role, status, created_at, updated_at
    FROM users WHERE email = $1
    `,
    [email]
  );
  return result.rows[0];
};

// للـ login بس: بترجّع hashed_password عشان نقارنه بـ bcrypt
export const getUserForLogin = async (email) => {
  const result = await pool.query(
    `
    SELECT id, name, email, role, status, hashed_password
    FROM users WHERE email = $1
    `,
    [email]
  );
  return result.rows[0];
};

// delete
export const deleteUser = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM users WHERE id = $1
    RETURNING id, name, email, role, status
    `,
    [id]
  );
  return result.rows[0];
};

// update (للأدمن)
export const updateUserStatus = async (id, newStatus) => {
  const result = await pool.query(
    `
    UPDATE users
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING id, name, email, role, status, updated_at
    `,
    [newStatus, id]
  );
  return result.rows[0];
};