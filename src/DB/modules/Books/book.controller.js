import { Router } from "express";
import * as BO from "./book.service.js";
import { authentication } from "../../../middleware/authentication.js";
import * as BV from "./validation.js";
import validation from "../../../middleware/validation.js"

const bookRouter = Router();

bookRouter.post("/",validation(BV.addBookValidation),BO.addBook)
bookRouter.get("/",authentication,BO.getBooks)
bookRouter.put("/:id",authentication,validation(BV.updateBookValidation),BO.updateBook)
bookRouter.delete("/:id",authentication,BO.deleteBook)



export default bookRouter