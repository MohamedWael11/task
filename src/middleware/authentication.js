import jwt from "jsonwebtoken";
import userModel from "../DB/models/user.model.js";

export const authentication=async(req,res,next)=>{

    const {authorization}=req.headers

    if(!authorization){
        throw new Error("token not exist",{cause:401})
    }
    const[prefix,token]=authorization.split(" ") || []

    if(!prefix || !token){
        throw new Error("token not exist",{cause:401})
    }

    let signature="";
    if(prefix=="Bearer"){
        signature="mwael"
    }else if(prefix=="admin"){
        signature="admin"
    }
    else{
        throw new Error(" Invalid prefix",{cause:400})
    }

    const decoded=jwt.verify(token,signature)

    const user=await userModel.findById(decoded.id)

    if(!user){
        throw new Error("user not exist",{cause:404})
        }

        req.user=user

        next()
}
