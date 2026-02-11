import express from 'express';
import dotenv from "dotenv";
import connectDb from './config/db.js';
import cors from "cors";
import { createClient } from 'redis';
import userRoutes from './routes/user.js'
import { connectRabbitMQ } from './config/rabbitmq.js';

dotenv.config();

connectDb();

connectRabbitMQ();

export const redisClient = createClient({ url: process.env.REDIS_URL || "redis://127.0.0.1:6379" });

redisClient
  .connect()
  .then(() => console.log("Connected to redis"))
  .catch(console.error)


const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/v1', userRoutes);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});