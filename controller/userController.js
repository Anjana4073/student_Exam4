
import User from "../model/userModel.js";
import bcrypt from 'bcrypt';
import Jwt from 'jsonwebtoken';
import dotenv from 'dotenv'
dotenv.config();
 export const registerUser=async(req,res)=>{
    try{
        const {name,email,password,phone}=req.body;
        if(!name || !email || !password || !phone){
            return res.status(401).json({
                message:"All feilds are required"
            })
        }
        //existing mail
        const existingUser= await User.find({email});
        if(existingUser){
             return res.status(401).json({
                message:"Email already exist"
            })
        }
        // pasword hashing
        const hashedPassword= await bcrypt.hash(password,10);

        //new user
        const newUser=new User({
            name,
            email,
            password:hashedPassword,
            phone
        });
//save new user to mongodb
await newUser.save();
res.status(200).json({
    message:"Registration successfull"
})
        }catch(error){
        res.status(400).json({
            message:"Registration failed"
        });
    }
}

export const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        if(!email==User.email){
            res.status(400).json({
                message:"invalid mail"
            })

        }
        const matchpassword=bcrypt.compare(password,User.password)
        if(!matchpassword){
              res.status(400).json({
                message:"invalid password"
            })
        }

        const token=Jwt.sign(
            {id:User._id},
            process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN}
        )
        res.status(200).json({
            message:"login successfull",
            token
        })

    }catch(error){
            res.status(400).json({
            message:" login failed"
        });
    }
}

