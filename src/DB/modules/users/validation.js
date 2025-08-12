import joi from "joi"


export const userValidation=({
    body:joi.object({
        name:joi.string().required(),
        email:joi.string().email().required(),
        password:joi.string().required().min(6).max(12),
        role:joi.string().required()
    }).required()
})

export const loginValidation=(
    {
    body:joi.object({
        email:joi.string().email().required(),
        password:joi.string().required().min(6).max(12),
    }).required()
})



