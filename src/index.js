import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRouter from "./routes/user.route.js";
import ConnectDB from './config/mongodb.config.js';

dotenv.config({
    path: './.env'
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(cors());
app.use("/api/user", userRouter);

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
        errors: err.errors || [],
        ...(process.env.NODE_ENV === 'development' && {stack: err.stack}) 
    
    })
})

app.get('/', (req,res) => {
    res.send('Hello')
});

ConnectDB()


app.listen(PORT, () => {
    console.log(`Server running on http://localHost:${PORT}`);
});