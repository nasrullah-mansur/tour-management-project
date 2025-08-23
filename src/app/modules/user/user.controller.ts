/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import cacheAsync from "../../utils/cacheAsync";
import { sendResponse } from "../../utils/sendResponse";
import { UserServices } from "./user.service";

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

const updateUser = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {

    const userId = req.params.id;
    const verifiedToken = req.user;

    const payload = req.body;

    const user = await UserServices.updateUser(userId as string, payload, verifiedToken as JwtPayload);

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "User updated successfully",
        data: user,
    })
})

export const UserController = {
    createUser,
    getAllUsers,
    updateUser
}

// Route matching (app.ts -> index.ts -> user.route.ts -> user.controller.ts) -> service -> model -> DB