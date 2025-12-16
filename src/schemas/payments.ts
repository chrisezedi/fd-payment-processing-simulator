import Joi from "joi";

export const createPaymentSchema = Joi.object({
    amount: Joi.number().required().positive().precision(2),
    userId: Joi.string().required().trim(),
    narration: Joi.string().required().max(100).trim()
})

export const updatePaymentStatusSchema = Joi.object({
    status: Joi.string().required().valid('pending', 'processing', 'completed', 'failed').trim()
})