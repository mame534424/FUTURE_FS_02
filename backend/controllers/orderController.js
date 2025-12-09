import { createOrder } from "../models/orderModel.js";

export const placeOrder = async (req, res) => {
  try {
    const orderId = await createOrder(req.body);
    res.status(201).json({ message: "Order placed", orderId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to place order" });
  }
};
