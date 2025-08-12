import mongoose from "mongoose";




export const userRole={
    user:"user",
    admin:"admin"
}

const  userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        trim:true,
    },
    role:{
        type:String,
        enum:Object.values(userRole),
        default:userRole.user
    }   
},{
    timestamps:true
})

const userModel=mongoose.model.User || mongoose.model("User",userSchema)

export default userModel;