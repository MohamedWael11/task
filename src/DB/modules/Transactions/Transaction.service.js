import transactionModel from "../../models/transaction.model.js";



export const borrowBook=async(req,res,next)=>{

    const { userId, bookId,availableCopies} =req.body;
 
    if(await transactionModel.findOne({userId,bookId})){
        throw new Error("Book already borrowed");
    }

    if (availableCopies < 1) {
        throw new Error("No copies available",{cause:404});
        }
    
    const transaction = await transactionModel.create({
          userId,
          bookId,
          status: "borrowed"
        });
    
        availableCopies -= 1;
        await transaction.save();
    
      return res.status(201).json({ message: "Book borrowed",transaction });
  
}

export const returnABook=async(req,res,next)=>{
    const {id}=req.params;

    const transaction=await transactionModel.findById(id);
    if(!transaction){
        throw new Error("Book not found");
    }
    if (req.user.role !== "admin" && String(transaction.userId) !== String(req.user._id)) {
        return res.status(403).json({ message: "Forbidden only borrower or admin can return" });
      }
    transaction.status="returned";
    await transaction.save();

    const book=await bookModel.findById(transaction.bookId);
    book.availableCopies = book.availableCopies + 1;
    await book.save();
    return res.status(200).json({message:"Book returned successfully",transaction})
}


export const userTransactions=async(req,res,next)=>{

    const transactions=await transactionModel.find({userId:req.user._id}).populate("bookId").populate("userId")
    if(!transactions){
        throw new Error("User not found");
    }

    return res.status(200).json({message:"User transactions",transactions})
}
