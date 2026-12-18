import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import router from './routes/userRoutes.js';

connectDB();

dotenv.config();

const app=express();

app.use(express.json());

app.get('/',(req,res)=>{
    res.status(201).json({
        message:"Student server is running"
    })
})
app.use('/api/user',router);

const PORT=process.env.PORT ;

app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`)
})
