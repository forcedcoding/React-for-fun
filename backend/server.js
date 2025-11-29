import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './route/cardRoutes.js';
import connectDB from './model/db.js';

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', router);

const PORT = process.env.PORT || 1000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
