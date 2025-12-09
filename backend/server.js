import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from "./routes/orderRoutes.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Server is running!');
});
app.use("/orders", orderRoutes);
// app.use(PATH, ROUTER_OR_MIDDLEWARE)



app.use('/products', productRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
