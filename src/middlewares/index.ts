import { ErrorRequestHandler, RequestHandler } from "express";
import Joi = require("joi");
import { IUserCreateRequest, IUserUpdateRequest } from "../interfaces";
import { BadRequest } from "../utils/errors/BadRequest";
import HttpError from "../utils/errors/HttpError";

export default class Middlewares {
    private static _createSchema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().email().required(),
    });

    private static _updateSchema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().email().required(),
    });

    public static error: ErrorRequestHandler = (err, _req, res, _next) => {
        if(err instanceof HttpError) {
            const {httpCode, message} = err;

            return res.status(httpCode).json({error: {message}});
        }

        return res.status(500).json({error: {message: err.message}});
    }

    public static createValidation: RequestHandler = (req, _res, next) => {
        const { email, firstName, lastName } = req.body as IUserCreateRequest;
        const { error } = Middlewares._createSchema.validate({
            email,
            firstName,
            lastName,
        });

        if (error) return next(new BadRequest(error.message));

        next();
    };

    public static updateValidation: RequestHandler = (req, _res, next) => {
        const { email, firstName, lastName } = req.body as IUserUpdateRequest;
        const { error } = Middlewares._createSchema.validate({
            email,
            firstName,
            lastName,
        });

        if (error) return next(new BadRequest(error.message));

        next();

    }


}



