import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import userRouter from './src/routes/user';
import bookingRouter from './src/routes/bookings';
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.get('/',(req,res)=>{
    res.status(201).json({message:"hi there"});
})

app.use('/user/auth',userRouter);
app.use('/booking',bookingRouter);

app.listen(3000,()=>{
    console.log('server is running on port :3000');
})