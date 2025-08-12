import userModel from "../../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

//================register================
export const register=async(req,res,next)=>{
    const {name,email,password,role}=req.body;

    if(await userModel.findOne({email})){
        throw new Error("User already exists");
    }

    const user=new userModel({name,email,password,role})

    const hash=await bcrypt.hash(password,10)

     user.password=hash;

    await user.save()

    return res.status(201).json({message:"User registered successfully",user})

}

//================login================
export const login=async(req,res,next)=>{
    const {email,password}=req.body;

    const user=await userModel.findOne({email});

    if(!user){
        throw new Error("User not found");
    }

    const isMatch=await bcrypt.compare(password,user.password);

    if(!isMatch){
        throw new Error("Invalid password");
    }

    const token=jwt.sign({id:user._id},"mwael",{expiresIn:"1h"})
    return res.status(200).json({message:"User logged in successfully",token})   
}

//=============get profile============
export const getProfile=async(req,res,next)=>{    
    const user=await userModel.findById(req.user?.id)
    if(!user){
        throw new Error("User not found");
    }

    user.password=undefined;
    return res.status(200).json({message:"User profile",user})
}
