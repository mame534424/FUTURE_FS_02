import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const getAllProducts = async () => {
  const res = await pool.query('SELECT * FROM products');
  return res.rows;
};

export const getProductById = async (id) => {
  const res = await pool.query('SELECT * FROM products WHERE id=$1', [id]);
  return res.rows[0];
};
