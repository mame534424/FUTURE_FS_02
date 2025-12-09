import express from 'express';
import { fetchProducts, fetchProduct } from '../controllers/productController.js';
const router = express.Router();

router.get('/', fetchProducts);
router.get('/:id', fetchProduct);

export default router;
