import { Router } from "express";
import * as UC from "./user.service.js";
import * as UV from "./validation.js";
import validation from "../../../middleware/validation.js"
import { authentication } from "../../../middleware/authentication.js";


const userRouter = Router();

userRouter.post("/register",validation(UV.userValidation) ,UC.register)
userRouter.post("/login", UC.login)
userRouter.get("/profile", authentication,UC.getProfile)




export default userRouter