import mongoose from "mongoose";




const transaction=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Book"
    },
    borrowDate:{
        type:Date,
        default:Date.now
    },
    returnDate:{
        type:Date,
        default:Date.now
    },
    status:{
        type:String,
        enum:["borrowed","returned"],
        required:true
    }
},{
    timestamps:true
})

const transactionModel=mongoose.model.Transaction || mongoose.model("Transaction",transaction)


export default transactionModel