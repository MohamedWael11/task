import joi from "joi"


export const addBookValidation=(
    {
        body:joi.object({
            title:joi.string().required(),
            author:joi.string().required(),
            publishedYear:joi.number().required(),
            availableCopies:joi.number().required(),
        }).required()
    }
)

export const updateBookValidation=(
    {
        body:joi.object({
            title:joi.string().required(),
            author:joi.string().required(),
            publishedYear:joi.number().required(),
            availableCopies:joi.number().required(),
        }).required()
    }
)





