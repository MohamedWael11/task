import joi from "joi"


export const borrowBookValidation=(
    {
        body:joi.object({
            userId:joi.string().required(),
            bookId:joi.string().required(),
            availableCopies:joi.number().required(),
        }).required()
    }
)

export const returnBookValidation=(
    {
        params:joi.object({
            id:joi.string().required(),
        }).required()
    }
)
