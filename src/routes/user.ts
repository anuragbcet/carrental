import { Router } from "express";
import prisma from "../utils/db";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET;
const userRouter = Router();

userRouter.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(401).json({ message: "Enter Creadentials" });
  }
  try {
    const exitingUser = await prisma.user.findFirst({
        where:{
            username:username
        }
    });
    if (exitingUser) {
        res.status(409).json({message:"username already exits"});
    }
     const saltRounds = 12;
     const hashedPassword = await bcrypt.hash(password,saltRounds)
     const newUser = await prisma.user.create({
        data: {
          username: username,
          password: hashedPassword,
        },
      });
      res.status(201).json({
        data: {
          message: "User created successfully",
          userId: newUser.id
        },
      });
  } catch (error) {
    console.log("error",error);
    res.status(400).json({message:"User Not Registered,Try again"})
  }
});

userRouter.post('/signin',async (req,res)=>{
    const {username,password} = req.body;
    if(!username || !password){
        res.status(400).json({message:"Enter valid username Or password"});
    }
    try {
        const user = await prisma.user.findFirst({where:{username:username}});
        if(!user){
            res.status(401).json({message:"User does not exist"});
        }
        const isMatch = await bcrypt.compare(password,user?.password as string);
        if(isMatch){
            const token = jwt.sign({username},JWT_SECRET || "");
            res.status(200).json({
              "message":"success",
              "token":token
            })
        }
        res.status(401).json({message:"Enter correct password"});
        
    } catch (error) {
        res.status(401).json({message:"Invalid credentials"});
    }

})


export default userRouter;
