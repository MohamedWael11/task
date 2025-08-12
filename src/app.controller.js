import checkConnectionDb from "./DB/connectionDB.js";
import bookRouter from "./DB/modules/Books/book.controller.js";
import transactionRouter from "./DB/modules/Transactions/Transaction.controller.js";
import userRouter from "./DB/modules/users/user.controller.js";





const bootStrap=(app,express)=>{

    app.use(express.json());

    app.get('/',(req,res)=>{
        return res.status(200).json({message:"Welcome to saraha app............💖👌😁"})
    })
    checkConnectionDb()

    app.use("/users",userRouter)
    app.use("/books",bookRouter)
    app.use("/transactions",transactionRouter)


    app.use("{/*demo}",(req,res,next)=>{
        return res.status(404).json({message:`404 url not found ${req.originalUrl}`})
    })
    app.use((err,req,res,next)=>{
        return res.status(err["cause"]|| 500).json({message:err.message,stack:err.stack,error:err})
    })
}


export default bootStrap
