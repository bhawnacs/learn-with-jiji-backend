import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import askjijiRoute from './routes/askjiji.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/ask-jiji', askjijiRoute);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});