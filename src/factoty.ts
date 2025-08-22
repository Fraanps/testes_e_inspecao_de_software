import { PrismaClient } from "@prisma/client";
import { Router } from "express";
import UserRepository from "./user/repositoy";
import UserRouter from "./user/router";
import UserService from "./user/service";
import UserController from "./user/controller";

export default class Factory{
    private static _prisma = new PrismaClient();

    public static get userRouter(){
        const userRepository = new UserRepository(Factory._prisma);
        const userService = new UserService(userRepository);
        const userController = new UserController(userService);
        const userRouter = new UserRouter(Router(), userController);


        return userRouter.router;

    }
}




