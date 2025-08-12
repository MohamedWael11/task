import mongoose from "mongoose";


const checkConnectionDb=async()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/app9").
    then(()=>console.log("success connect to DB...............💖👌😁"))
    .catch((error)=>console.log("fail connect to DB............🤦‍♂️😵‍💫😡",error))
}

export default checkConnectionDb