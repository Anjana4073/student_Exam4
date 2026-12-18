import  mongoose from 'mongoose';
import dotenv from "dotenv";
dotenv.config();

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongodb connect successfully");
    }catch(error){
        console.log("failed to connect mongodb:",error);
    }
}

export default connectDB;