/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { UserServices } from "./user.service";
import cacheAsync from "../../utils/cacheAsync";
import { sendResponse } from "../../utils/sendResponse";

const createUser = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const user = await UserServices.createUser(req.body);

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "User created successfully",
        data: user,
    })
})

const getAllUsers = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const result = await UserServices.getAllUsers();

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: "All users retrieved successfully",
        data: result.data,
        meta: result.meta

    })
})

export const UserController = {
    createUser,
    getAllUsers
}

// Route matching (app.ts -> index.ts -> user.route.ts -> user.controller.ts) -> service -> model -> DB