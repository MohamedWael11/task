import { Router } from "express";
import * as TO from "./Transaction.service.js";
import { authentication } from "../../../middleware/authentication.js";
import validation from "../../../middleware/validation.js"
import * as TV from "./validation.js";

const transactionRouter = Router();

transactionRouter.post("/borrow",validation(TV.borrowBookValidation),TO.borrowBook)
transactionRouter.post("/return/:id",authentication,validation(TV.returnBookValidation),TO.returnABook)
transactionRouter.get("/user",authentication,TO.userTransactions)






export default transactionRouter