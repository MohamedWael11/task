import bookModel from "../../models/book.model.js";
import jwt from "jsonwebtoken"


export const addBook=async(req,res,next)=>{
    const {title,author,publishedYear,availableCopies}=req.body;
    if(await bookModel.findOne({title})){
        throw new Error("book already exists");
    } 
    const book=new bookModel({title,author,publishedYear,availableCopies})
    await book.save()

    return res.status(201).json({message:"Book added successfully",book})
}


export const getBooks=async(req,res,next)=>{
    const books=await bookModel.find()
    if(!books){
        throw new Error("Books not found");
    }
    return res.status(200).json({message:"show all Books successfully",books})
}

export const updateBook=async(req,res,next)=>{
    const {title,author,publishedYear,availableCopies}=req.body;

    const updatedBook=await bookModel.findByIdAndUpdate(req.params.id,{title,author,publishedYear,availableCopies},{new:true})
    if(!updatedBook){
        throw new Error("Book not found");
    }
    return res.status(200).json({message:"Book updated successfully",updatedBook})
}

export const deleteBook=async(req,res,next)=>{
    const {id}=req.params;
    const book=await bookModel.findByIdAndDelete(id)

    if(!book){
        throw new Error("Book not found");
    }
    return res.status(200).json({message:"Book deleted successfully",book})
}

