import Joi from "joi";
import { NextFunction, Request, Response } from 'express';

export const validator = (schema: Joi.ObjectSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body || {}, {abortEarly: false, allowUnknown: false});
        if (error) {
            const errors = error.details.map(detail => detail.message);

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors
            });
        }
        next();
    }

}