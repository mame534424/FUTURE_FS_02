import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Save order
export const createOrder = async (orderData) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { name, email, address, items, total } = orderData;

    const orderRes = await client.query(
      "INSERT INTO orders (name, email, address, total) VALUES ($1,$2,$3,$4) RETURNING id",
      [name, email, address, total]
    );

    const orderId = orderRes.rows[0].id;

    const insertItems = items.map(
      (item) =>
        client.query(
          "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4)",
          [orderId, item.id, item.qty, item.price]
        )
    );

    await Promise.all(insertItems);

    await client.query("COMMIT");
    return orderId;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};
